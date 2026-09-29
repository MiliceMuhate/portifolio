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
    # Tutor de IA v1.5 (.claude/tutor/02, 04, 11) — onboarding por livro: porquê
    # este livro, e se há um entregável a proteger (define a integridade do
    # tutor, ver app/tutor/constitution.py).
    learning_goal = Column(Text, default="")
    regime = Column(String(16), nullable=False, default="auto")
    exam_date = Column(String, default="")
    study_id = Column(String(36), ForeignKey("studies.id", ondelete="SET NULL"), nullable=True)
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
    # Tutor de IA v1.5 (.claude/tutor/04 §4.3, 12) — metadados do turno (nunca
    # mostrados ao leitor; alimentam o modelo do aprendiz e o orquestrador).
    # None nas mensagens do utilizador e nas respostas antigas.
    meta = Column(json_column(), nullable=True)
    session_id = Column(String(36), ForeignKey("study_sessions.id", ondelete="SET NULL"), nullable=True)
    # Página e trecho seleccionado em que a mensagem foi feita — substituem o
    # que antes só existia no cliente (tutor.js `page`/`excerpt`, perdido a
    # cada reload); persistidos a sério agora.
    page = Column(Integer, nullable=True)
    selection = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)

    book = relationship("Book", back_populates="tutor_messages")


class LearnerProfile(Base):
    """Tutor de IA v1.5 (.claude/tutor/05, 12) — uma linha por utilizador,
    reaproveitada por todos os livros. `style`/`habits`/`metacognition` ficam
    vazios até à v3 (só `tutor_initiative`/`interests` se preenchem agora)."""

    __tablename__ = "learner_profile"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, unique=True, index=True)
    tutor_initiative = Column(String(16), nullable=False, default="activo")
    interests = Column(json_column(), nullable=False, default=list)
    style = Column(json_column(), nullable=False, default=dict)
    habits = Column(json_column(), nullable=False, default=dict)
    metacognition = Column(json_column(), nullable=False, default=dict)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)


class StudySession(Base):
    """Tutor de IA v1.5 (.claude/tutor/02 §3/§5, 12) — período de estudo com
    início/fecho; a conversa em si continua a viver por livro em
    `book_tutor_messages`, isto só marca onde uma sessão começou e acabou."""

    __tablename__ = "study_sessions"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    book_id = Column(String(36), ForeignKey("books.id", ondelete="CASCADE"), nullable=False, index=True)
    goal = Column(String, default="livre")
    mode = Column(String(32), nullable=False, default="leitura_acompanhada")
    planned_minutes = Column(Integer, nullable=True)
    started_at = Column(DateTime(timezone=True), default=now, nullable=False)
    closed_at = Column(DateTime(timezone=True), nullable=True)
    plan = Column(json_column(), nullable=True)
    summary = Column(json_column(), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)


class LearnerEvent(Base):
    """Tutor de IA v1.5 (.claude/tutor/05 §4, 12) — modelo xAPI-like, só
    inserção (nunca UPDATE); alimentado pelo `meta` que o modelo devolve a
    cada turno (app/tutor/meta.py)."""

    __tablename__ = "learner_events"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    book_id = Column(String(36), ForeignKey("books.id", ondelete="SET NULL"), nullable=True, index=True)
    session_id = Column(String(36), ForeignKey("study_sessions.id", ondelete="SET NULL"), nullable=True)
    verb = Column(String(64), nullable=False)
    object = Column(json_column(), nullable=False, default=dict)
    context = Column(json_column(), nullable=True)
    result = Column(json_column(), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)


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
    # Jogo de memória — estado por estudo: { level, chapterId, levelChangedAt }.
    # None até ao primeiro uso (o nível inicial deriva então de `progress`,
    # ver app/study_game.py). Nunca escrito pelo PATCH normal do estudo.
    game = Column(json_column(), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)
    updated_at = Column(DateTime(timezone=True), default=now, onupdate=now, nullable=False)

    cards = relationship("StudyCard", back_populates="study", cascade="all, delete-orphan")


class StudyCard(Base):
    """Jogo de memória — um cartão gerado pela IA (flashcard ou escolha
    múltipla) para um estudo/capítulo, a um nível de dificuldade (1–5, ver
    app/study_game.LEVELS). Guarda também o estado de repetição espaçada
    (caixa de Leitner + próxima revisão), actualizado a cada resposta."""

    __tablename__ = "study_cards"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    study_id = Column(String(36), ForeignKey("studies.id", ondelete="CASCADE"), nullable=False, index=True)
    # id client-side de `studies.chapters[]` — não é FK (os capítulos vivem
    # numa coluna JSON); None = cartão sobre o estudo em geral.
    chapter_id = Column(String, nullable=True)
    kind = Column(String(16), nullable=False)  # 'flashcard' | 'escolha_multipla'
    level = Column(Integer, nullable=False, default=1)
    front = Column(Text, nullable=False)
    back = Column(Text, nullable=False, default="")
    options = Column(json_column(), nullable=False, default=list)
    correct_index = Column(Integer, nullable=True)
    explanation = Column(Text, default="")
    box = Column(Integer, nullable=False, default=0)
    times_seen = Column(Integer, nullable=False, default=0)
    times_correct = Column(Integer, nullable=False, default=0)
    last_reviewed_at = Column(DateTime(timezone=True), nullable=True)
    next_review_at = Column(DateTime(timezone=True), nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)

    study = relationship("Study", back_populates="cards")
    reviews = relationship("StudyCardReview", back_populates="card", cascade="all, delete-orphan")


class StudyCardReview(Base):
    """Jogo de memória — uma resposta a um cartão. Só inserção (como
    learner_events); alimenta o ajuste adaptativo do nível do estudo."""

    __tablename__ = "study_card_reviews"

    id = Column(String(36), primary_key=True, default=new_id)
    user_id = Column(String, nullable=False, index=True)
    study_id = Column(String(36), ForeignKey("studies.id", ondelete="CASCADE"), nullable=False, index=True)
    card_id = Column(String(36), ForeignKey("study_cards.id", ondelete="CASCADE"), nullable=False, index=True)
    level = Column(Integer, nullable=False)
    correct = Column(Boolean, nullable=False)
    choice = Column(Integer, nullable=True)
    created_at = Column(DateTime(timezone=True), default=now, nullable=False)

    card = relationship("StudyCard", back_populates="reviews")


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
