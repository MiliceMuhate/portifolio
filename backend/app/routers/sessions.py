from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db, get_owned_book
from app.models import StudySession
from app.schemas import StudySessionCreate, StudySessionRead, StudySessionUpdate

router = APIRouter(prefix="/api/sessions", tags=["sessions"])


def _get_owned_session(db: Session, session_id: str, uid: str) -> StudySession:
    # Mesmo padrão de posse que get_owned_book (app/deps.py): filtra por id
    # E user_id na mesma query, 404 único para "não existe" e "não é teu".
    session = (
        db.query(StudySession)
        .filter(StudySession.id == session_id, StudySession.user_id == uid)
        .first()
    )
    if not session:
        raise HTTPException(status_code=404, detail="Sessão não encontrada")
    return session


@router.post("", response_model=StudySessionRead, status_code=201)
def start_session(payload: StudySessionCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    get_owned_book(db, payload.book_id, uid)
    session = StudySession(
        user_id=uid,
        book_id=payload.book_id,
        goal=payload.goal,
        mode=payload.mode,
        planned_minutes=payload.planned_minutes,
        started_at=datetime.now(timezone.utc),
    )
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


@router.patch("/{session_id}", response_model=StudySessionRead)
def close_session(
    session_id: str,
    payload: StudySessionUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    session = _get_owned_session(db, session_id, uid)
    session.summary = payload.summary
    session.closed_at = datetime.now(timezone.utc)
    db.commit()
    db.refresh(session)
    return session
