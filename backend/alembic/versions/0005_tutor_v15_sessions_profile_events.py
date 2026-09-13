"""Tutor de IA v1.5: onboarding por livro, sessões, perfil do aprendiz, eventos

Revision ID: 0005
Revises: 0004
Create Date: 2026-09-13

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "0005"
down_revision = "0004"
branch_labels = None
depends_on = None


def json_col():
    return sa.JSON().with_variant(postgresql.JSONB(), "postgresql")


def upgrade():
    # study_sessions primeiro — book_tutor_messages.session_id e
    # learner_events.session_id referenciam-na.
    op.create_table(
        "study_sessions",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column(
            "book_id",
            sa.String(length=36),
            sa.ForeignKey("books.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("goal", sa.String(), server_default="livre"),
        sa.Column("mode", sa.String(length=32), nullable=False, server_default="leitura_acompanhada"),
        sa.Column("planned_minutes", sa.Integer(), nullable=True),
        sa.Column("started_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("closed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("plan", json_col(), nullable=True),
        sa.Column("summary", json_col(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_study_sessions_user_id", "study_sessions", ["user_id"])
    op.create_index("ix_study_sessions_book_id", "study_sessions", ["book_id"])

    op.create_table(
        "learner_profile",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False, unique=True),
        sa.Column("tutor_initiative", sa.String(length=16), nullable=False, server_default="activo"),
        sa.Column("interests", json_col(), nullable=False),
        sa.Column("style", json_col(), nullable=False),
        sa.Column("habits", json_col(), nullable=False),
        sa.Column("metacognition", json_col(), nullable=False),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_learner_profile_user_id", "learner_profile", ["user_id"])

    op.create_table(
        "learner_events",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column(
            "book_id",
            sa.String(length=36),
            sa.ForeignKey("books.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column(
            "session_id",
            sa.String(length=36),
            sa.ForeignKey("study_sessions.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column("verb", sa.String(length=64), nullable=False),
        sa.Column("object", json_col(), nullable=False),
        sa.Column("context", json_col(), nullable=True),
        sa.Column("result", json_col(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_learner_events_user_id", "learner_events", ["user_id"])
    op.create_index("ix_learner_events_book_id", "learner_events", ["book_id"])

    # books: onboarding por livro (.claude/tutor/02 §1)
    op.add_column("books", sa.Column("learning_goal", sa.Text(), server_default=""))
    op.add_column("books", sa.Column("regime", sa.String(length=16), nullable=False, server_default="auto"))
    op.add_column("books", sa.Column("exam_date", sa.String(), server_default=""))
    # batch_alter_table: SQLite não suporta ALTER TABLE ADD COLUMN com FK
    # inline (só via recriação da tabela, que é o que o modo batch faz por
    # baixo); em Postgres o batch é transparente, sem custo.
    with op.batch_alter_table("books") as batch_op:
        batch_op.add_column(
            sa.Column("study_id", sa.String(length=36), nullable=True)
        )
        batch_op.create_foreign_key(
            "fk_books_study_id", "studies", ["study_id"], ["id"], ondelete="SET NULL"
        )

    # book_tutor_messages: metadados do turno + sessão + âncora persistida
    op.add_column("book_tutor_messages", sa.Column("meta", json_col(), nullable=True))
    op.add_column("book_tutor_messages", sa.Column("page", sa.Integer(), nullable=True))
    op.add_column("book_tutor_messages", sa.Column("selection", sa.Text(), nullable=True))
    with op.batch_alter_table("book_tutor_messages") as batch_op:
        batch_op.add_column(
            sa.Column("session_id", sa.String(length=36), nullable=True)
        )
        batch_op.create_foreign_key(
            "fk_book_tutor_messages_session_id", "study_sessions", ["session_id"], ["id"], ondelete="SET NULL"
        )


def downgrade():
    with op.batch_alter_table("book_tutor_messages") as batch_op:
        batch_op.drop_constraint("fk_book_tutor_messages_session_id", type_="foreignkey")
        batch_op.drop_column("session_id")
    op.drop_column("book_tutor_messages", "selection")
    op.drop_column("book_tutor_messages", "page")
    op.drop_column("book_tutor_messages", "meta")

    with op.batch_alter_table("books") as batch_op:
        batch_op.drop_constraint("fk_books_study_id", type_="foreignkey")
        batch_op.drop_column("study_id")
    op.drop_column("books", "exam_date")
    op.drop_column("books", "regime")
    op.drop_column("books", "learning_goal")

    op.drop_index("ix_learner_events_book_id", table_name="learner_events")
    op.drop_index("ix_learner_events_user_id", table_name="learner_events")
    op.drop_table("learner_events")

    op.drop_index("ix_learner_profile_user_id", table_name="learner_profile")
    op.drop_table("learner_profile")

    op.drop_index("ix_study_sessions_book_id", table_name="study_sessions")
    op.drop_index("ix_study_sessions_user_id", table_name="study_sessions")
    op.drop_table("study_sessions")
