"""Jogo de memória dos estudos — flashcards e escolha múltipla gerados pela IA.

Tudo o que é determinístico vive aqui (níveis, montagem da ronda, repetição
espaçada, ajuste adaptativo do nível); a IA só é chamada para gerar cartões
novos quando os que já estão guardados não chegam para uma ronda — reentrar
num estudo reaproveita os cartões persistidos em `study_cards`.

Princípios (.claude/tutor/07): formativo, sem penalização visível do erro,
ao nível de Bloom certo, escolha múltipla com distractores diagnósticos.
"""

import random
from datetime import datetime, timedelta, timezone
from typing import Optional

from sqlalchemy.orm import Session

from app.anthropic_client import call as anthropic_call
from app.models import Book, Study, StudyCard, StudyCardReview

# Níveis alinhados com a taxonomia de Bloom — o nível diz ao modelo que tipo
# de pergunta fazer, não só "mais difícil".
LEVELS = {
    1: ("Iniciante", "recordar: definições, termos e factos essenciais, formulados de forma directa"),
    2: ("Básico", "compreender: explicar por palavras próprias, reconhecer exemplos, distinguir o que é do que não é"),
    3: ("Intermédio", "aplicar: usar o conceito numa situação concreta ou num pequeno problema"),
    4: ("Avançado", "analisar: comparar conceitos confundíveis, encontrar causas, detectar erros num raciocínio"),
    5: ("Especialista", "avaliar: julgar abordagens, prever consequências, casos-limite e trade-offs"),
}
MIN_LEVEL, MAX_LEVEL = 1, 5

ALL_CHAPTERS = ""  # valor de `game.chapterId` que significa "todos os capítulos"

ROUND_SIZE = 8
GENERATE_BATCH = 8

# Caixas de Leitner: intervalo até à próxima revisão depois de um acerto
# que leva o cartão para a caixa i. Erro → caixa 0, revê daqui a 10 min.
BOX_INTERVALS = [
    timedelta(minutes=10),
    timedelta(days=1),
    timedelta(days=3),
    timedelta(days=7),
    timedelta(days=14),
    timedelta(days=30),
]
MASTERED_BOX = 3

# Ajuste adaptativo do nível, contado só sobre respostas dadas desde a
# última mudança de nível (senão uma descida voltava logo a subir com o
# histórico antigo).
LEVEL_UP_WINDOW, LEVEL_UP_MIN_CORRECT = 8, 7
LEVEL_DOWN_WINDOW, LEVEL_DOWN_MAX_CORRECT = 6, 2

NOTES_CONTEXT_MAX_CHARS = 6000
EXISTING_FRONTS_MAX = 60


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _aware(dt: Optional[datetime]) -> Optional[datetime]:
    # SQLite devolve datetimes sem fuso; Postgres com. Normaliza para UTC.
    if dt is not None and dt.tzinfo is None:
        return dt.replace(tzinfo=timezone.utc)
    return dt


def level_label(level: int) -> str:
    return LEVELS[level][0]


def _level_from_progress(progress: int) -> int:
    # Nível inicial, antes de haver respostas: o progresso que o leitor
    # marcou no estudo. Não passa de 3 — "avançado" tem de ser ganho.
    progress = progress or 0
    if progress >= 67:
        return 3
    if progress >= 34:
        return 2
    return 1


def _chapter_ids(study: Study) -> list[str]:
    return [c.get("id") for c in (study.chapters or []) if c.get("id")]


def current_level(study: Study) -> int:
    level = (study.game or {}).get("level")
    if isinstance(level, int) and MIN_LEVEL <= level <= MAX_LEVEL:
        return level
    return _level_from_progress(study.progress)


def current_chapter_id(study: Study) -> Optional[str]:
    """None = todos os capítulos. Sem escolha explícita, o capítulo actual é
    o último adicionado (é onde o leitor vai no estudo)."""
    ids = _chapter_ids(study)
    game = study.game or {}
    if "chapterId" in game:
        chosen = game["chapterId"]
        if chosen == ALL_CHAPTERS:
            return None
        if chosen in ids:
            return chosen
    return ids[-1] if ids else None


def _set_game(study: Study, **changes) -> None:
    # Reatribui o dict inteiro para o SQLAlchemy detectar a alteração na
    # coluna JSON (mutar in-place não marca a linha como suja).
    study.game = {**(study.game or {}), **changes}


def update_game(study: Study, *, level: Optional[int], chapter_id: Optional[str]) -> None:
    changes = {}
    if level is not None:
        level = max(MIN_LEVEL, min(MAX_LEVEL, level))
        if level != current_level(study):
            changes["levelChangedAt"] = _now().isoformat()
        changes["level"] = level
    if chapter_id is not None:
        changes["chapterId"] = chapter_id if chapter_id in _chapter_ids(study) else ALL_CHAPTERS
    if changes:
        if "level" not in (study.game or {}) and "level" not in changes:
            changes["level"] = current_level(study)
        _set_game(study, **changes)


def _cards_in_scope(db: Session, study: Study, chapter_id: Optional[str]) -> list[StudyCard]:
    cards = db.query(StudyCard).filter(StudyCard.study_id == study.id).all()
    if chapter_id is not None:
        return [c for c in cards if c.chapter_id == chapter_id]
    # "Todos": ignora cartões de capítulos entretanto apagados.
    valid = set(_chapter_ids(study))
    return [c for c in cards if c.chapter_id is None or c.chapter_id in valid]


def _is_due(card: StudyCard, now: datetime) -> bool:
    return card.times_seen > 0 and (card.next_review_at is None or _aware(card.next_review_at) <= now)


def game_state(db: Session, study: Study) -> dict:
    level = current_level(study)
    chapter_id = current_chapter_id(study)
    cards = _cards_in_scope(db, study, chapter_id)
    now = _now()
    return {
        "level": level,
        "level_label": level_label(level),
        "chapter_id": chapter_id,
        "total_cards": len(cards),
        "mastered_cards": sum(1 for c in cards if c.box >= MASTERED_BOX),
        "due_cards": sum(1 for c in cards if _is_due(c, now)),
    }


# ---------- Geração pela IA ----------

def _obj(properties: dict, required: list[str]) -> dict:
    return {"type": "object", "properties": properties, "required": required, "additionalProperties": False}


CARDS_JSON_SCHEMA = _obj(
    {
        "cartoes": {
            "type": "array",
            "items": _obj(
                {
                    "tipo": {"enum": ["flashcard", "escolha_multipla"]},
                    "frente": {"type": "string"},
                    "verso": {"type": "string"},
                    "opcoes": {"type": "array", "items": {"type": "string"}},
                    "correta": {"type": "integer"},
                    "explicacao": {"type": "string"},
                },
                ["tipo", "frente", "verso", "opcoes", "correta", "explicacao"],
            ),
        }
    },
    ["cartoes"],
)

SYSTEM_PROMPT = """\
Tu crias cartões para o jogo de memória de uma aplicação pessoal de estudo. O objectivo é
que o estudante consolide o que está a estudar através de recuperação activa — não é um
exame, é treino. Escreves em português de Portugal, sem emoji.

Regras:
- Cada cartão testa UMA ideia importante do tema e do capítulo indicados. Prefere o que é
  central e transferível a detalhes triviais (datas, números de página, nomes de secções).
- Respeita o nível pedido: a pergunta tem de exigir o processo cognitivo desse nível.
- Se o estudante tem notas no capítulo, ancora-te nelas: é o que ele está de facto a estudar.
  Podes completar com conhecimento geral sólido sobre o tema, mas nunca inventes factos,
  referências ou citações. Em matéria técnica, verifica cada resposta antes de a dar.
- Flashcard: `frente` é uma pergunta ou pedido curto; `verso` é a resposta, concisa (1–3
  frases). `opcoes` = [] e `correta` = -1.
- Escolha múltipla: `frente` é a pergunta; exactamente 4 `opcoes`, curtas e paralelas na
  forma; `correta` é o índice (0–3) da certa. Os distractores são plausíveis e diagnósticos
  (cada um corresponde a um erro de compreensão real), nunca absurdos nem "todas as
  anteriores". `verso` repete a resposta certa por extenso.
- `explicacao`: 1–2 frases que dizem PORQUE é que a resposta é essa (e, na escolha múltipla,
  onde está o erro mais tentador). É o feedback que o estudante lê depois de responder.
- Não repitas nem reformules perguntas da lista <ja_existentes>.
"""


def _build_user_prompt(
    study: Study, chapter_id: Optional[str], level: int, n_flash: int, n_mc: int, existing_fronts: list[str], books: list[Book]
) -> str:
    chapters = study.chapters or []
    chapter_titles = [c.get("title") or "(sem título)" for c in chapters]
    target = next((c for c in chapters if c.get("id") == chapter_id), None)

    notes = [n for n in (study.notes or []) if chapter_id is None or n.get("chapterId") == chapter_id]
    notes_text = ""
    for n in notes:
        piece = f"- [{n.get('type', 'nota')}] {n.get('content', '').strip()}\n"
        if len(notes_text) + len(piece) > NOTES_CONTEXT_MAX_CHARS:
            break
        notes_text += piece

    resources = [f"- {r.get('title')} ({r.get('type')})" for r in (study.resources or []) if r.get("title")]
    book_lines = [f"- {b.title}" + (f" — {b.author}" if b.author else "") for b in books if b.title]

    name, bloom = LEVELS[level]
    parts = [
        "<estudo>",
        f"Matéria: {study.title or '(sem título)'}",
        f"Descrição: {study.description or '(sem descrição)'}",
        f"Capítulos: {'; '.join(chapter_titles) if chapter_titles else '(nenhum)'}",
        "</estudo>",
        f"<foco>{'Capítulo: ' + (target.get('title') or '(sem título)') if target else 'O estudo inteiro (todos os capítulos)'}</foco>",
    ]
    if notes_text:
        parts += ["<notas_do_estudante>", notes_text.rstrip(), "</notas_do_estudante>"]
    if resources:
        parts += ["<recursos>", *resources, "</recursos>"]
    if book_lines:
        parts += ["<livros_ligados>", *book_lines, "</livros_ligados>"]
    if existing_fronts:
        parts += ["<ja_existentes>", *[f"- {f}" for f in existing_fronts], "</ja_existentes>"]
    parts.append(
        f"<pedido>Nível {level}/5 — {name}: {bloom}. Cria {n_flash} flashcard(s) e {n_mc} pergunta(s) "
        f"de escolha múltipla.</pedido>"
    )
    return "\n".join(parts)


def _clean_card(raw: dict) -> Optional[dict]:
    front = (raw.get("frente") or "").strip()
    back = (raw.get("verso") or "").strip()
    explanation = (raw.get("explicacao") or "").strip()
    if not front:
        return None

    if raw.get("tipo") == "escolha_multipla":
        options = [o.strip() for o in (raw.get("opcoes") or []) if isinstance(o, str) and o.strip()]
        correct = raw.get("correta")
        if not (3 <= len(options) <= 5) or not isinstance(correct, int) or not (0 <= correct < len(options)):
            return None
        if len(set(options)) != len(options):
            return None
        # Baralha no backend: os modelos tendem a pôr a certa sempre nas
        # mesmas posições.
        answer = options[correct]
        random.shuffle(options)
        return {
            "kind": "escolha_multipla",
            "front": front,
            "back": back or answer,
            "options": options,
            "correct_index": options.index(answer),
            "explanation": explanation,
        }

    if not back:
        return None
    return {"kind": "flashcard", "front": front, "back": back, "options": [], "correct_index": None, "explanation": explanation}


def generate_cards(db: Session, study: Study, chapter_id: Optional[str], level: int, count: int) -> list[StudyCard]:
    """Chama a IA e grava os cartões novos. Pode levantar httpx.HTTPError —
    o router decide o que fazer (ronda só com os cartões existentes)."""
    existing = (
        db.query(StudyCard.front)
        .filter(StudyCard.study_id == study.id)
        .order_by(StudyCard.created_at.desc())
        .limit(EXISTING_FRONTS_MAX)
        .all()
    )
    existing_fronts = [f for (f,) in existing]
    books = db.query(Book).filter(Book.study_id == study.id, Book.user_id == study.user_id).all()

    n_mc = (count + 1) // 2
    n_flash = count - n_mc
    user_prompt = _build_user_prompt(study, chapter_id, level, n_flash, n_mc, existing_fronts, books)
    result = anthropic_call(
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": user_prompt}],
        schema=CARDS_JSON_SCHEMA,
        max_tokens=4096,
    )

    seen = {f.strip().lower() for f in existing_fronts}
    created = []
    for raw in result.get("cartoes", []) or []:
        clean = _clean_card(raw)
        if not clean or clean["front"].lower() in seen:
            continue
        seen.add(clean["front"].lower())
        card = StudyCard(user_id=study.user_id, study_id=study.id, chapter_id=chapter_id, level=level, **clean)
        db.add(card)
        created.append(card)
    db.commit()
    for card in created:
        db.refresh(card)
    return created


# ---------- Ronda e respostas ----------

def pick_round(db: Session, study: Study) -> tuple[list[StudyCard], int, int]:
    """Devolve (cartões da ronda, nível, quantos cartões novos faltam gerar).
    Prioridade: cartões em revisão vencidos (qualquer nível ≤ actual — rever
    o que já se aprendeu), depois cartões nunca vistos do nível actual."""
    level = current_level(study)
    cards = _cards_in_scope(db, study, current_chapter_id(study))
    now = _now()

    due = sorted(
        (c for c in cards if c.level <= level and _is_due(c, now)),
        key=lambda c: (c.box, _aware(c.next_review_at) or now),
    )
    fresh = [c for c in cards if c.times_seen == 0 and c.level == level]
    random.shuffle(fresh)

    # Até 5 revisões por ronda, para haver sempre espaço para material novo;
    # se não houver cartões novos suficientes, completa com mais revisões.
    n_due = min(len(due), ROUND_SIZE - 3)
    chosen = due[:n_due] + fresh[: ROUND_SIZE - n_due]
    chosen += due[n_due:][: ROUND_SIZE - len(chosen)]
    return chosen, level, ROUND_SIZE - len(chosen)


def _next_level(db: Session, study: Study, level: int) -> Optional[str]:
    since = (study.game or {}).get("levelChangedAt")
    since = datetime.fromisoformat(since) if since else None
    rows = (
        db.query(StudyCardReview)
        .filter(StudyCardReview.study_id == study.id, StudyCardReview.level == level)
        .order_by(StudyCardReview.created_at.desc())
        .limit(LEVEL_UP_WINDOW)
        .all()
    )
    # Filtro de data em Python: em SQLite os datetimes voltam sem fuso.
    recent = [r.correct for r in rows if since is None or _aware(r.created_at) >= since]

    if level < MAX_LEVEL and len(recent) >= LEVEL_UP_WINDOW and sum(recent) >= LEVEL_UP_MIN_CORRECT:
        return "subiu"
    last = recent[:LEVEL_DOWN_WINDOW]
    if level > MIN_LEVEL and len(last) >= LEVEL_DOWN_WINDOW and sum(last) <= LEVEL_DOWN_MAX_CORRECT:
        return "desceu"
    return None


def record_answer(db: Session, study: Study, card: StudyCard, correct: bool, choice: Optional[int]) -> Optional[str]:
    now = _now()
    card.times_seen += 1
    if correct:
        card.times_correct += 1
        card.box = min(card.box + 1, len(BOX_INTERVALS) - 1)
    else:
        card.box = 0
    card.last_reviewed_at = now
    card.next_review_at = now + BOX_INTERVALS[card.box]

    # O ajuste de nível conta as respostas ao nível actual do estudo (a
    # cartões desse nível), não revisões de cartões de níveis anteriores.
    level = current_level(study)
    db.add(StudyCardReview(
        user_id=study.user_id, study_id=study.id, card_id=card.id,
        level=card.level, correct=correct, choice=choice, created_at=now,
    ))
    db.flush()

    change = _next_level(db, study, level) if card.level == level else None
    if change:
        new_level = level + (1 if change == "subiu" else -1)
        _set_game(study, level=new_level, levelChangedAt=now.isoformat())
    elif "level" not in (study.game or {}):
        # Fixa o nível inicial (derivado do progresso) na primeira resposta,
        # para não saltar se o leitor mexer depois no slider de progresso.
        _set_game(study, level=level)
    db.commit()
    db.refresh(card)
    return change
