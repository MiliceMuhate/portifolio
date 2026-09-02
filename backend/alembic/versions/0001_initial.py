"""schema inicial: books, projects, studies, quotes, todo_lists

Revision ID: 0001
Revises:
Create Date: 2026-09-01

"""
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision = "0001"
down_revision = None
branch_labels = None
depends_on = None


def json_type():
    return sa.JSON().with_variant(postgresql.JSONB(), "postgresql")


def upgrade():
    op.create_table(
        "projects",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column("title", sa.String(), nullable=False, server_default=""),
        sa.Column("description", sa.Text(), server_default=""),
        sa.Column("status", sa.String(), nullable=False, server_default="nao_iniciado"),
        sa.Column("progress", sa.Integer(), server_default="0"),
        sa.Column("tech_stack", json_type(), nullable=False, server_default="[]"),
        sa.Column("repository_url", sa.String(), server_default=""),
        sa.Column("deploy_url", sa.String(), server_default=""),
        sa.Column("start_date", sa.String(), server_default=""),
        sa.Column("notes", sa.Text(), server_default=""),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_projects_user_id", "projects", ["user_id"])

    op.create_table(
        "books",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column("title", sa.String(), nullable=False, server_default=""),
        sa.Column("author", sa.String(), server_default=""),
        sa.Column("genre", sa.String(), server_default=""),
        sa.Column("emoji", sa.String(), server_default=""),
        sa.Column("status", sa.String(), nullable=False, server_default="quero_ler"),
        sa.Column("rating", sa.Integer(), server_default="0"),
        sa.Column("current_page", sa.Integer(), server_default="0"),
        sa.Column("total_pages", sa.Integer(), server_default="0"),
        sa.Column("start_date", sa.String(), server_default=""),
        sa.Column("finish_date", sa.String(), server_default=""),
        sa.Column("notes", sa.Text(), server_default=""),
        sa.Column("page_notes", json_type(), nullable=False, server_default="[]"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_books_user_id", "books", ["user_id"])

    op.create_table(
        "studies",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column("title", sa.String(), nullable=False, server_default=""),
        sa.Column("description", sa.Text(), server_default=""),
        sa.Column("status", sa.String(), nullable=False, server_default="nao_iniciado"),
        sa.Column("progress", sa.Integer(), server_default="0"),
        sa.Column("start_date", sa.String(), server_default=""),
        sa.Column("resources", json_type(), nullable=False, server_default="[]"),
        sa.Column("chapters", json_type(), nullable=False, server_default="[]"),
        sa.Column("notes", json_type(), nullable=False, server_default="[]"),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_studies_user_id", "studies", ["user_id"])

    op.create_table(
        "quotes",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column("text", sa.Text(), nullable=False, server_default=""),
        sa.Column("author", sa.String(), server_default=""),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_quotes_user_id", "quotes", ["user_id"])

    op.create_table(
        "todo_lists",
        sa.Column("id", sa.String(length=36), primary_key=True),
        sa.Column("user_id", sa.String(), nullable=False),
        sa.Column("title", sa.String(), nullable=False, server_default=""),
        sa.Column("items", json_type(), nullable=False, server_default="[]"),
        sa.Column(
            "project_id",
            sa.String(length=36),
            sa.ForeignKey("projects.id", ondelete="SET NULL"),
            nullable=True,
        ),
        sa.Column("created_at", sa.DateTime(timezone=True), nullable=False),
        sa.Column("updated_at", sa.DateTime(timezone=True), nullable=False),
    )
    op.create_index("ix_todo_lists_user_id", "todo_lists", ["user_id"])


def downgrade():
    op.drop_table("todo_lists")
    op.drop_table("quotes")
    op.drop_table("studies")
    op.drop_table("books")
    op.drop_table("projects")
