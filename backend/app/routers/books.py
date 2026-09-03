from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException, UploadFile
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session

from app.config import settings
from app.deps import get_current_uid, get_db
from app.models import Book
from app.schemas import BookCreate, BookRead, BookUpdate
from app.storage import pdf_path

router = APIRouter(prefix="/api/books", tags=["books"])


def _get_owned_book(db: Session, book_id: str, uid: str) -> Book:
    book = db.query(Book).filter(Book.id == book_id, Book.user_id == uid).first()
    if not book:
        raise HTTPException(status_code=404, detail="Livro não encontrado")
    return book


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
    book = _get_owned_book(db, book_id, uid)

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(book, field, value)
    book.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(book)
    return book


@router.delete("/{book_id}", status_code=204)
def delete_book(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    book = _get_owned_book(db, book_id, uid)

    db.delete(book)
    db.commit()
    return None


@router.post("/{book_id}/pdf", response_model=BookRead)
async def upload_book_pdf(
    book_id: str,
    file: UploadFile,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    book = _get_owned_book(db, book_id, uid)

    content = await file.read()
    max_bytes = settings.max_pdf_size_mb * 1024 * 1024
    if len(content) > max_bytes:
        raise HTTPException(status_code=413, detail=f"Ficheiro maior que {settings.max_pdf_size_mb}MB")
    if not content.startswith(b"%PDF-"):
        raise HTTPException(status_code=400, detail="O ficheiro não parece ser um PDF válido")

    pdf_path(book_id).write_bytes(content)
    book.has_pdf = True
    book.pdf_original_name = file.filename
    book.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(book)
    return book


@router.get("/{book_id}/pdf")
def get_book_pdf(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    book = _get_owned_book(db, book_id, uid)
    path = pdf_path(book_id)
    if not book.has_pdf or not path.exists():
        raise HTTPException(status_code=404, detail="PDF não encontrado")

    return FileResponse(path, media_type="application/pdf", filename=book.pdf_original_name or "livro.pdf")


@router.delete("/{book_id}/pdf", response_model=BookRead)
def delete_book_pdf(book_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    book = _get_owned_book(db, book_id, uid)

    path = pdf_path(book_id)
    if path.exists():
        path.unlink()
    book.has_pdf = False
    book.pdf_original_name = None
    book.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(book)
    return book
