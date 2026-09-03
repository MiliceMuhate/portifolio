"""books: has_pdf, pdf_original_name, highlights

Revision ID: 0002
Revises: 0001
Create Date: 2026-09-03

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "0002"
down_revision = "0001"
branch_labels = None
depends_on = None


def json_type():
    return sa.JSON().with_variant(postgresql.JSONB(), "postgresql")


def upgrade():
    op.add_column("books", sa.Column("has_pdf", sa.Boolean(), nullable=False, server_default=sa.false()))
    op.add_column("books", sa.Column("pdf_original_name", sa.String(), nullable=True))
    op.add_column("books", sa.Column("highlights", json_type(), nullable=False, server_default="[]"))


def downgrade():
    op.drop_column("books", "highlights")
    op.drop_column("books", "pdf_original_name")
    op.drop_column("books", "has_pdf")
