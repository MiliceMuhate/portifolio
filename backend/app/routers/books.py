from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db
from app.models import Book
from app.schemas import BookCreate, BookRead, BookUpdate

router = APIRouter(prefix="/api/books", tags=["books"])


@router.get("", response_model=list[BookRead])
def list_books(db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    return db.query(Book).filter(Book.user_id == uid).order_by(Book.updated_at.desc()).all()


@router.post("", response_model=BookRead, status_code=201)
def create_book(payload: BookCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    book = Book(user_id=uid, **payload.model_dump())
    db.add(book)
    db.commit()
    db.refresh(book)
    return book


@router.patch("/{book_id}", response_model=BookRead)
def update_book(
    book_id: str,
    payload: BookUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    book = db.query(Book).filter(Book.id == book_id, Book.user_id == uid).first()
    if not book:
        raise HTTPException(status_code=404, detail="Livro não encontrado")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(book, field, value)
    book.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(book)
    return book


@router.delete("/{book_id}", status_code=204)
def delete_book(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    book = db.query(Book).filter(Book.id == book_id, Book.user_id == uid).first()
    if not book:
        raise HTTPException(status_code=404, detail="Livro não encontrado")

    db.delete(book)
    db.commit()
    return None
