from pathlib import Path

from app.config import settings


def pdf_path(book_id: str) -> Path:
    directory = Path(settings.pdf_storage_dir)
    directory.mkdir(parents=True, exist_ok=True)
    return directory / f"{book_id}.pdf"
