from fastapi import Header, HTTPException, status
from firebase_admin import auth as firebase_auth
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.firebase_admin import get_firebase_app
from app.models import Book


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_owned_book(db: Session, book_id: str, uid: str) -> Book:
    book = db.query(Book).filter(Book.id == book_id, Book.user_id == uid).first()
    if not book:
        raise HTTPException(status_code=404, detail="Livro não encontrado")
    return book


def get_current_uid(authorization: str = Header(default=None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token em falta")

    token = authorization.removeprefix("Bearer ").strip()
    get_firebase_app()
    try:
        decoded = firebase_auth.verify_id_token(token)
    except Exception:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Token inválido")

    return decoded["uid"]
