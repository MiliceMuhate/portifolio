import uuid
from datetime import datetime, timezone

from sqlalchemy import JSON, Boolean, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import relationship

from app.database import Base


def new_id() -> str:
    return str(uuid.uuid4())


def now() -> datetime:
    return datetime.now(timezone.utc)


def json_column():
    return JSON().with_variant(JSONB(), "postgresql")


class Book(Base):
    __tablename__ = "books"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False, default="")
    author = Column(String, default="")
    genre = Column(String, default="")
    emoji = Column(String, default="")
    status = Column(String, nullable=False, default="quero_ler")
    rating = Column(Integer, default=0)
    current_page = Column(Integer, default=0)
    total_pages = Column(Integer, default=0)
    start_date = Column(String, default="")
    finish_date = Column(String, default="")
    notes = Column(Text, default="")
    page_notes = Column(json_column(), nullable=False, default=list)
    has_pdf = Column(Boolean, nullable=False, default=False)
    pdf_original_name = Column(String, nullable=True)
    highlights = Column(json_column(), nullable=False, default=list)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)

    tutor_messages = relationship("BookTutorMessage", back_populates="book", cascade="all, delete-orphan")


class BookTutorMessage(Base):
    __tablename__ = "book_tutor_messages"

    id = Column(String(36), primary_key=True, default=new_id)
    book_id = Column(String(36), ForeignKey("books.id", ondelete="CASCADE"), nullable=False, index=True)
    role = Column(String(16), nullable=False)
    content = Column(Text, nullable=False)
    # Blocos tipados da folha de explicação (só nas respostas do assistente;
    # None nas mensagens do utilizador e nas respostas antigas anteriores a
    # esta coluna — o frontend trata isso como um único bloco "resumo").
    blocks = Column(json_column(), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)

    book = relationship("Book", back_populates="tutor_messages")


class Project(Base):
    __tablename__ = "projects"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False, default="")
    description = Column(Text, default="")
    status = Column(String, nullable=False, default="nao_iniciado")
    progress = Column(Integer, default=0)
    tech_stack = Column(json_column(), nullable=False, default=list)
    repository_url = Column(String, default="")
    deploy_url = Column(String, default="")
    start_date = Column(String, default="")
    notes = Column(Text, default="")
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)

    todo_lists = relationship("TodoList", back_populates="project")


class Study(Base):
    __tablename__ = "studies"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False, default="")
    description = Column(Text, default="")
    status = Column(String, nullable=False, default="nao_iniciado")
    progress = Column(Integer, default=0)
    start_date = Column(String, default="")
    resources = Column(json_column(), nullable=False, default=list)
    chapters = Column(json_column(), nullable=False, default=list)
    notes = Column(json_column(), nullable=False, default=list)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)


class Quote(Base):
    __tablename__ = "quotes"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    text = Column(Text, nullable=False, default="")
    author = Column(String, default="")
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)


class TodoList(Base):
    __tablename__ = "todo_lists"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    title = Column(String, nullable=False, default="")
    items = Column(json_column(), nullable=False, default=list)
    project_id = Column(String(36), ForeignKey("projects.id", ondelete="SET NULL"), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)

    project = relationship("Project", back_populates="todo_lists")
