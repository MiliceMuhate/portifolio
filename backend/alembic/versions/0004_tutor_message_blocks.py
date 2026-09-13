"""book_tutor_messages: coluna blocks para a folha de explicação estruturada

Revision ID: 0004
Revises: 0003
Create Date: 2026-09-13

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "0004"
down_revision = "0003"
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        "book_tutor_messages",
        sa.Column(
            "blocks",
            sa.JSON().with_variant(postgresql.JSONB(), "postgresql"),
            nullable=True,
        ),
    )


def downgrade():
    op.drop_column("book_tutor_messages", "blocks")
