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
    # Onboarding do livro — tutor de IA v1.5 (.claude/tutor/02 §1, 12)
    learning_goal: str = ""
    regime: str = "auto"
    exam_date: str = ""
    study_id: Optional[str] = None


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
    learning_goal: Optional[str] = None
    regime: Optional[str] = None
    exam_date: Optional[str] = None
    study_id: Optional[str] = None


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
    # v1.5 (.claude/tutor/04, 12): trecho seleccionado (persistido a sério,
    # substitui o campo client-only `excerpt` que o frontend usava antes),
    # sessão activa, e uma acção especial (ex: 'fechar_sessao') que o
    # orquestrador trata de forma diferente de uma pergunta normal.
    selection: Optional[str] = None
    session_id: Optional[str] = None
    action: Optional[str] = None


class TutorMessageRead(CamelModel):
    id: str
    role: str
    content: str
    blocks: Optional[list[dict[str, Any]]] = None
    meta: Optional[dict[str, Any]] = None
    session_id: Optional[str] = None
    page: Optional[int] = None
    selection: Optional[str] = None
    created_at: datetime


class TutorMessageQuizAnswer(CamelModel):
    # Regista a escolha do leitor num bloco `quiz` já gravado, para que a
    # folha de explicação não volte a mostrá-lo como por responder a cada
    # vez que o turno é re-renderizado (troca de chip, reload, etc.) — ver
    # `blocks[blockIndex].escolhida` em routers/tutor.py.
    block_index: int
    escolhida: int


# ---------- Tutor v1.5: sessões, perfil do aprendiz ----------

class StudySessionCreate(CamelModel):
    book_id: str
    goal: str = "livre"
    mode: str = "leitura_acompanhada"
    planned_minutes: Optional[int] = None


class StudySessionUpdate(CamelModel):
    summary: Optional[dict[str, Any]] = None


class StudySessionRead(CamelModel):
    id: str
    book_id: str
    goal: str
    mode: str
    planned_minutes: Optional[int] = None
    started_at: datetime
    closed_at: Optional[datetime] = None
    summary: Optional[dict[str, Any]] = None
    created_at: datetime


class LearnerProfileUpdate(CamelModel):
    tutor_initiative: Optional[str] = None
    interests: Optional[list[str]] = None


class LearnerProfileRead(CamelModel):
    id: str
    tutor_initiative: str
    interests: list[str] = []
    style: dict[str, Any] = {}
    habits: dict[str, Any] = {}
    metacognition: dict[str, Any] = {}
    created_at: datetime
    updated_at: datetime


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
    # Estado do jogo de memória — só leitura aqui; muda via
    # PATCH /api/studies/{id}/game e pelas respostas aos cartões.
    game: Optional[dict[str, Any]] = None
    created_at: datetime
    updated_at: datetime


# ---------- Jogo de memória dos estudos ----------

class StudyCardRead(CamelModel):
    id: str
    study_id: str
    chapter_id: Optional[str] = None
    kind: str
    level: int
    front: str
    back: str = ""
    options: list[str] = []
    correct_index: Optional[int] = None
    explanation: str = ""
    box: int = 0
    times_seen: int = 0
    times_correct: int = 0
    last_reviewed_at: Optional[datetime] = None
    next_review_at: Optional[datetime] = None
    created_at: datetime


class StudyGameState(CamelModel):
    level: int
    level_label: str
    chapter_id: Optional[str] = None  # None = todos os capítulos
    total_cards: int = 0
    mastered_cards: int = 0
    due_cards: int = 0


class StudyGameUpdate(CamelModel):
    level: Optional[int] = None
    # '' = todos os capítulos; um id de `chapters[]` = só esse capítulo
    chapter_id: Optional[str] = None


class StudyGameRoundRead(CamelModel):
    game: StudyGameState
    cards: list[StudyCardRead]
    generated: int = 0
    warning: Optional[str] = None


class StudyCardAnswer(CamelModel):
    # Escolha múltipla: `choice` (o backend decide se está certo).
    # Flashcard: `correct` (auto-avaliação "sabia" / "não sabia").
    choice: Optional[int] = None
    correct: Optional[bool] = None


class StudyCardAnswerRead(CamelModel):
    card: StudyCardRead
    correct: bool
    game: StudyGameState
    level_change: Optional[str] = None  # 'subiu' | 'desceu'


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
