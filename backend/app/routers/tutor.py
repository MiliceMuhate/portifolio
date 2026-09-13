import httpx
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.anthropic_client import ask_tutor
from app.deps import get_current_uid, get_db, get_owned_book
from app.models import BookTutorMessage
from app.schemas import TutorMessageCreate, TutorMessageRead

router = APIRouter(prefix="/api/books", tags=["tutor"])

HISTORY_LIMIT = 20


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
    book = get_owned_book(db, book_id, uid)

    history = (
        db.query(BookTutorMessage)
        .filter(BookTutorMessage.book_id == book_id)
        .order_by(BookTutorMessage.created_at.desc())
        .limit(HISTORY_LIMIT)
        .all()
    )
    history = [{"role": m.role, "content": m.content} for m in reversed(history)]

    user_message = BookTutorMessage(book_id=book_id, role="user", content=payload.content)
    db.add(user_message)
    db.commit()

    try:
        reply_blocks = ask_tutor(
            title=book.title,
            author=book.author,
            page=payload.page,
            page_text=payload.page_text or "",
            history=history,
            user_message=payload.content,
        )
    except httpx.HTTPStatusError as err:
        raise HTTPException(
            status_code=502,
            detail=f"O tutor de IA não respondeu ({err.response.status_code}: {err.response.text[:200]}).",
        )
    except httpx.HTTPError as err:
        raise HTTPException(status_code=502, detail=f"O tutor de IA não respondeu ({err}).")

    # `content` guarda o texto do bloco "resumo" (sempre o primeiro) — é o
    # que volta a ser enviado ao Claude como histórico de conversa em
    # pedidos seguintes, que espera strings simples, não JSON.
    resumo_text = next((b.get("texto", "") for b in reply_blocks if b.get("tipo") == "resumo"), "")
    assistant_message = BookTutorMessage(
        book_id=book_id, role="assistant", content=resumo_text, blocks=reply_blocks
    )
    db.add(assistant_message)
    db.commit()
    db.refresh(assistant_message)
    return assistant_message
