from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db
from app.models import Project
from app.schemas import ProjectCreate, ProjectRead, ProjectUpdate

router = APIRouter(prefix="/api/projects", tags=["projects"])


@router.get("", response_model=list[ProjectRead])
def list_projects(db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    return db.query(Project).filter(Project.user_id == uid).order_by(Project.updated_at.desc()).all()


@router.post("", response_model=ProjectRead, status_code=201)
def create_project(payload: ProjectCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    project = Project(user_id=uid, **payload.model_dump())
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


@router.patch("/{project_id}", response_model=ProjectRead)
def update_project(
    project_id: str,
    payload: ProjectUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    project = db.query(Project).filter(Project.id == project_id, Project.user_id == uid).first()
    if not project:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    project.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
def delete_project(project_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    project = db.query(Project).filter(Project.id == project_id, Project.user_id == uid).first()
    if not project:
        raise HTTPException(status_code=404, detail="Projeto não encontrado")

    db.delete(project)
    db.commit()
    return None
