from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db
from app.models import Study
from app.schemas import StudyCreate, StudyRead, StudyUpdate

router = APIRouter(prefix="/api/studies", tags=["studies"])


@router.get("", response_model=list[StudyRead])
def list_studies(db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    return db.query(Study).filter(Study.user_id == uid).order_by(Study.updated_at.desc()).all()


@router.post("", response_model=StudyRead, status_code=201)
def create_study(payload: StudyCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    study = Study(user_id=uid, **payload.model_dump())
    db.add(study)
    db.commit()
    db.refresh(study)
    return study


@router.patch("/{study_id}", response_model=StudyRead)
def update_study(
    study_id: str,
    payload: StudyUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    study = db.query(Study).filter(Study.id == study_id, Study.user_id == uid).first()
    if not study:
        raise HTTPException(status_code=404, detail="Estudo não encontrado")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(study, field, value)
    study.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(study)
    return study


@router.delete("/{study_id}", status_code=204)
def delete_study(study_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    study = db.query(Study).filter(Study.id == study_id, Study.user_id == uid).first()
    if not study:
        raise HTTPException(status_code=404, detail="Estudo não encontrado")

    db.delete(study)
    db.commit()
    return None
