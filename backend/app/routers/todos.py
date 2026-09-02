from datetime import datetime, timezone

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.deps import get_current_uid, get_db
from app.models import TodoList
from app.schemas import TodoListCreate, TodoListRead, TodoListUpdate

router = APIRouter(prefix="/api/todos", tags=["todos"])


@router.get("", response_model=list[TodoListRead])
def list_todo_lists(db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    return db.query(TodoList).filter(TodoList.user_id == uid).order_by(TodoList.created_at.asc()).all()


@router.post("", response_model=TodoListRead, status_code=201)
def create_todo_list(payload: TodoListCreate, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    todo_list = TodoList(user_id=uid, title=payload.title, items=[])
    db.add(todo_list)
    db.commit()
    db.refresh(todo_list)
    return todo_list


@router.patch("/{list_id}", response_model=TodoListRead)
def update_todo_list(
    list_id: str,
    payload: TodoListUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    todo_list = db.query(TodoList).filter(TodoList.id == list_id, TodoList.user_id == uid).first()
    if not todo_list:
        raise HTTPException(status_code=404, detail="Lista não encontrada")

    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(todo_list, field, value)
    todo_list.updated_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(todo_list)
    return todo_list


@router.delete("/{list_id}", status_code=204)
def delete_todo_list(list_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    todo_list = db.query(TodoList).filter(TodoList.id == list_id, TodoList.user_id == uid).first()
    if not todo_list:
        raise HTTPException(status_code=404, detail="Lista não encontrada")

    db.delete(todo_list)
    db.commit()
    return None
