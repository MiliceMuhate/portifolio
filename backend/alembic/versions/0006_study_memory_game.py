"""Jogo de memória dos estudos: cartões gerados pela IA, respostas, estado do jogo

Revision ID: 0006
Revises: 0005
Create Date: 2026-09-29

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "0006"
down_revision = "0005"
branch_labels = None
depends_on = None


def json_col():
    return sa.JSON().with_variant(postgresql.JSONB(), "postgresql")


def upgrade():
    op.add_column("studies", sa.Column("game", json_col(), nullable=True))

    op.create_table(
        "study_cards",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column(
            "study_id",
            sa.String(length=36),
            sa.ForeignKey("studies.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("chapter_id", sa.String(), nullable=True),
        sa.Column("kind", sa.String(length=16), nullable=False),
        sa.Column("level", sa.Integer(), nullable=False, server_default="1"),
        sa.Column("front", sa.Text(), nullable=False),
        sa.Column("back", sa.Text(), nullable=False, server_default=""),
        sa.Column("options", json_col(), nullable=False),
        sa.Column("correct_index", sa.Integer(), nullable=True),
        sa.Column("explanation", sa.Text(), server_default=""),
        sa.Column("box", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("times_seen", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("times_correct", sa.Integer(), nullable=False, server_default="0"),
        sa.Column("last_reviewed_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("next_review_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_study_cards_user_id", "study_cards", ["user_id"])
    op.create_index("ix_study_cards_study_id", "study_cards", ["study_id"])

    op.create_table(
        "study_card_reviews",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column(
            "study_id",
            sa.String(length=36),
            sa.ForeignKey("studies.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column(
            "card_id",
            sa.String(length=36),
            sa.ForeignKey("study_cards.id", ondelete="CASCADE"),
            nullable=False,
        ),
        sa.Column("level", sa.Integer(), nullable=False),
        sa.Column("correct", sa.Boolean(), nullable=False),
        sa.Column("choice", sa.Integer(), nullable=True),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_study_card_reviews_user_id", "study_card_reviews", ["user_id"])
    op.create_index("ix_study_card_reviews_study_id", "study_card_reviews", ["study_id"])
    op.create_index("ix_study_card_reviews_card_id", "study_card_reviews", ["card_id"])


def downgrade():
    op.drop_index("ix_study_card_reviews_card_id", table_name="study_card_reviews")
    op.drop_index("ix_study_card_reviews_study_id", table_name="study_card_reviews")
    op.drop_index("ix_study_card_reviews_user_id", table_name="study_card_reviews")
    op.drop_table("study_card_reviews")

    op.drop_index("ix_study_cards_study_id", table_name="study_cards")
    op.drop_index("ix_study_cards_user_id", table_name="study_cards")
    op.drop_table("study_cards")

    op.drop_column("studies", "game")
