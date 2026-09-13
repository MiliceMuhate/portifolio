from datetime import datetime
from typing import Any, Optional

from pydantic import BaseModel, ConfigDict
from pydantic.alias_generators import to_camel


class CamelModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, from_attributes=True)


# ---------- Books ----------

class BookBase(CamelModel):
    title: str = ""
    author: str = ""
    genre: str = ""
    emoji: str = ""
    status: str = "quero_ler"
    rating: int = 0
    current_page: int = 0
    total_pages: int = 0
    start_date: str = ""
    finish_date: str = ""
    notes: str = ""
    page_notes: list[dict[str, Any]] = []
    highlights: list[dict[str, Any]] = []


class BookCreate(BookBase):
    pass


class BookUpdate(CamelModel):
    title: Optional[str] = None
    author: Optional[str] = None
    genre: Optional[str] = None
    emoji: Optional[str] = None
    status: Optional[str] = None
    rating: Optional[int] = None
    current_page: Optional[int] = None
    total_pages: Optional[int] = None
    start_date: Optional[str] = None
    finish_date: Optional[str] = None
    notes: Optional[str] = None
    page_notes: Optional[list[dict[str, Any]]] = None
    highlights: Optional[list[dict[str, Any]]] = None


class BookRead(BookBase):
    id: str
    has_pdf: bool = False
    pdf_original_name: Optional[str] = None
    created_at: datetime
    updated_at: datetime


# ---------- Book tutor (IA) ----------

class TutorMessageCreate(CamelModel):
    content: str
    page: Optional[int] = None
    page_text: Optional[str] = None


class TutorMessageRead(CamelModel):
    id: str
    role: str
    content: str
    blocks: Optional[list[dict[str, Any]]] = None
    created_at: datetime


# ---------- Projects ----------

class ProjectBase(CamelModel):
    title: str = ""
    description: str = ""
    status: str = "nao_iniciado"
    progress: int = 0
    tech_stack: list[str] = []
    repository_url: str = ""
    deploy_url: str = ""
    start_date: str = ""
    notes: str = ""


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(CamelModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    progress: Optional[int] = None
    tech_stack: Optional[list[str]] = None
    repository_url: Optional[str] = None
    deploy_url: Optional[str] = None
    start_date: Optional[str] = None
    notes: Optional[str] = None


class ProjectRead(ProjectBase):
    id: str
    created_at: datetime
    updated_at: datetime


# ---------- Studies ----------

class StudyBase(CamelModel):
    title: str = ""
    description: str = ""
    status: str = "nao_iniciado"
    progress: int = 0
    start_date: str = ""
    resources: list[dict[str, Any]] = []
    chapters: list[dict[str, Any]] = []
    notes: list[dict[str, Any]] = []


class StudyCreate(StudyBase):
    pass


class StudyUpdate(CamelModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    progress: Optional[int] = None
    start_date: Optional[str] = None
    resources: Optional[list[dict[str, Any]]] = None
    chapters: Optional[list[dict[str, Any]]] = None
    notes: Optional[list[dict[str, Any]]] = None


class StudyRead(StudyBase):
    id: str
    created_at: datetime
    updated_at: datetime


# ---------- Quotes ----------

class QuoteBase(CamelModel):
    text: str = ""
    author: str = ""


class QuoteCreate(QuoteBase):
    pass


class QuoteUpdate(CamelModel):
    text: Optional[str] = None
    author: Optional[str] = None


class QuoteRead(QuoteBase):
    id: str
    created_at: datetime
    updated_at: datetime


# ---------- Todo lists ----------

class TodoListCreate(CamelModel):
    title: str = ""


class TodoListUpdate(CamelModel):
    title: Optional[str] = None
    items: Optional[list[dict[str, Any]]] = None
    project_id: Optional[str] = None


class TodoListRead(CamelModel):
    id: str
    title: str = ""
    items: list[dict[str, Any]] = []
    project_id: Optional[str] = None
    created_at: datetime
    updated_at: datetime
