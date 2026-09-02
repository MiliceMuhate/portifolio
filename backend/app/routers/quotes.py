from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db
from app.models import Quote
from app.schemas import QuoteCreate, QuoteRead, QuoteUpdate

router = APIRouter(prefix="/api/quotes", tags=["quotes"])


@router.get("", response_model=list[QuoteRead])
def list_quotes(db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    return db.query(Quote).filter(Quote.user_id == uid).order_by(Quote.created_at.desc()).all()


@router.post("", response_model=QuoteRead, status_code=201)
def create_quote(payload: QuoteCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    quote = Quote(user_id=uid, **payload.model_dump())
    db.add(quote)
    db.commit()
    db.refresh(quote)
    return quote


@router.patch("/{quote_id}", response_model=QuoteRead)
def update_quote(
    quote_id: str,
    payload: QuoteUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    quote = db.query(Quote).filter(Quote.id == quote_id, Quote.user_id == uid).first()
    if not quote:
        raise HTTPException(status_code=404, detail="Frase não encontrada")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(quote, field, value)
    quote.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(quote)
    return quote


@router.delete("/{quote_id}", status_code=204)
def delete_quote(quote_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    quote = db.query(Quote).filter(Quote.id == quote_id, Quote.user_id == uid).first()
    if not quote:
        raise HTTPException(status_code=404, detail="Frase não encontrada")

    db.delete(quote)
    db.commit()
    return None
