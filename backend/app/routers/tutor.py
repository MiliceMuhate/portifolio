from typing import Optional

import httpx
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.anthropic_client import call as anthropic_call
from app.deps import get_current_uid, get_db, get_owned_book
from app.models import BookTutorMessage, LearnerProfile, StudySession
from app.schemas import StudySessionRead, TutorMessageCreate, TutorMessageQuizAnswer, TutorMessageRead
from app.tutor import meta as meta_module
from app.tutor import orchestrator, prompt_builder
from app.tutor.blocks_schema import BLOCKS_JSON_SCHEMA, serialize_blocks_to_text, validate_composition

router = APIRouter(prefix="/api/books", tags=["tutor"])

# Linhas lidas da BD para montar o histórico (o prompt_builder corta ainda
# mais, para ~10 — ver .claude/tutor/11 C15).
HISTORY_QUERY_LIMIT = 20


def _get_or_create_profile(db: Session, uid: str) -> LearnerProfile:
    profile = db.query(LearnerProfile).filter(LearnerProfile.user_id == uid).first()
    if not profile:
        profile = LearnerProfile(user_id=uid)
        db.add(profile)
        db.commit()
        db.refresh(profile)
    return profile


@router.get("/{book_id}/tutor/session", response_model=Optional[StudySessionRead])
def get_active_session(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    """A sessão activa (não fechada) mais recente deste livro, se existir —
    para o frontend retomá-la ao reabrir o livro em vez de perder a
    referência a cada reload (a sessão só é criada lazily, mas cobre toda a
    conversa livre até "Fechar sessão"; sem isto o botão de fechar não tinha
    nada para fechar depois de um reload)."""
    get_owned_book(db, book_id, uid)
    return (
        db.query(StudySession)
        .filter(StudySession.book_id == book_id, StudySession.user_id == uid, StudySession.closed_at.is_(None))
        .order_by(StudySession.started_at.desc())
        .first()
    )


@router.get("/{book_id}/tutor/messages", response_model=list[TutorMessageRead])
def list_tutor_messages(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    get_owned_book(db, book_id, uid)
    return (
        db.query(BookTutorMessage)
        .filter(BookTutorMessage.book_id == book_id)
        .order_by(BookTutorMessage.created_at.asc())
        .all()
    )


@router.post("/{book_id}/tutor/messages", response_model=TutorMessageRead, status_code=201)
def send_tutor_message(
    book_id: str,
    payload: TutorMessageCreate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    """Pipeline v1.5 (.claude/tutor/04 §5.1, 11 §4 passo 5): grava a mensagem
    do leitor → orchestrator.plan_turn() decide a instrução do turno →
    prompt_builder.build() monta o prompt em camadas → anthropic_client.call()
    → valida a disciplina de blocos (1 retry) → grava a resposta → meta.apply()
    (best-effort) → devolve.
    """
    book = get_owned_book(db, book_id, uid)

    session = None
    if payload.session_id:
        session = (
            db.query(StudySession)
            .filter(StudySession.id == payload.session_id, StudySession.user_id == uid)
            .first()
        )

    is_first_message = (
        db.query(BookTutorMessage.id).filter(BookTutorMessage.book_id == book_id).first() is None
    )

    history_rows = (
        db.query(BookTutorMessage)
        .filter(BookTutorMessage.book_id == book_id)
        .order_by(BookTutorMessage.created_at.desc())
        .limit(HISTORY_QUERY_LIMIT)
        .all()
    )
    history = [{"role": m.role, "content": m.content} for m in reversed(history_rows)]

    user_message = BookTutorMessage(
        book_id=book_id,
        role="user",
        content=payload.content,
        page=payload.page,
        selection=payload.selection,
        session_id=payload.session_id,
    )
    db.add(user_message)
    db.commit()

    profile = _get_or_create_profile(db, uid)
    turn_instruction, allow_many, skip_terminal_hint = orchestrator.plan_turn(
        book=book, session=session, is_first_message=is_first_message, action=payload.action
    )

    system, messages = prompt_builder.build(
        book=book,
        learner_profile=profile,
        session=session,
        history=history,
        page=payload.page,
        page_text=payload.page_text or "",
        selection=payload.selection,
        turn_instruction=turn_instruction,
    )
    messages.append({"role": "user", "content": payload.content})

    try:
        result = anthropic_call(system=system, messages=messages, schema=BLOCKS_JSON_SCHEMA, max_tokens=2048)
    except httpx.HTTPStatusError as err:
        raise HTTPException(
            status_code=502,
            detail=f"O tutor de IA não respondeu ({err.response.status_code}: {err.response.text[:200]}).",
        )
    except httpx.HTTPError as err:
        raise HTTPException(status_code=502, detail=f"O tutor de IA não respondeu ({err}).")

    blocks = result.get("blocos", [])
    reply_meta = result.get("meta", {}) or {}

    require_terminal = not (skip_terminal_hint or reply_meta.get("compreensaoDemonstrada"))
    ok, reason = validate_composition(blocks, allow_many=allow_many, require_terminal=require_terminal)
    if not ok:
        # 1 retry nomeando a violação (.claude/tutor/04 §4.2) — a correcção
        # vai no `system` (não como mensagem 'role: system' a meio da
        # conversa: esse mecanismo não é suportado em todos os modelos,
        # incluindo o Haiku usado aqui), `messages` fica igual.
        corrected_system = (
            f"{system}\n\n<correcao>A tua resposta anterior violou a disciplina de blocos: "
            f"{reason}. Corrige isto e responde de novo, desta vez em conformidade.</correcao>"
        )
        try:
            result = anthropic_call(
                system=corrected_system, messages=messages, schema=BLOCKS_JSON_SCHEMA, max_tokens=2048
            )
            blocks = result.get("blocos", []) or blocks
            reply_meta = result.get("meta", {}) or reply_meta
        except httpx.HTTPError:
            pass  # aceita a resposta original mesmo que viole a disciplina

    if not blocks:
        blocks = [
            {"tipo": "resumo", "texto": "O tutor não conseguiu formular uma resposta desta vez. Tenta reformular a pergunta."}
        ]

    content = serialize_blocks_to_text(blocks) or "(sem conteúdo)"
    assistant_message = BookTutorMessage(
        book_id=book_id,
        role="assistant",
        content=content,
        blocks=blocks,
        meta=reply_meta,
        session_id=payload.session_id,
    )
    db.add(assistant_message)
    db.commit()
    db.refresh(assistant_message)

    meta_module.apply(db, reply_meta, user_id=uid, book_id=book_id, session_id=payload.session_id)

    return assistant_message


@router.patch("/{book_id}/tutor/messages/{message_id}/quiz-answer", response_model=TutorMessageRead)
def answer_quiz_block(
    book_id: str,
    message_id: str,
    payload: TutorMessageQuizAnswer,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    """Grava a escolha do leitor num bloco `quiz` já respondido pelo tutor —
    sem isto o quiz "esquece-se" a cada re-render (troca de chip, reload) e
    volta sempre a pedir resposta. `blocks` é reatribuído por inteiro (não
    mutado in-place) para o SQLAlchemy detectar a alteração na coluna JSON.
    """
    book = get_owned_book(db, book_id, uid)
    message = (
        db.query(BookTutorMessage)
        .filter(BookTutorMessage.id == message_id, BookTutorMessage.book_id == book.id)
        .first()
    )
    if not message or not isinstance(message.blocks, list) or not (0 <= payload.block_index < len(message.blocks)):
        raise HTTPException(status_code=404, detail="Bloco não encontrado.")

    block = dict(message.blocks[payload.block_index])
    if block.get("tipo") != "quiz":
        raise HTTPException(status_code=400, detail="Só é possível responder a blocos de quiz.")

    blocks = list(message.blocks)
    block["escolhida"] = payload.escolhida
    blocks[payload.block_index] = block
    message.blocks = blocks
    db.commit()
    db.refresh(message)
    return message
