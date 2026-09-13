"""Aplica o `meta` devolvido pelo modelo a cada turno — .claude/tutor/04 §4.3.

v1.5: só regista em `learner_events` (o `meta` completo como `object`);
`concept_mastery`/FSRS são v2, nada aqui os actualiza ainda. Best-effort:
nunca deve fazer a mensagem principal falhar.
"""

from sqlalchemy.orm import Session as DBSession

from app.models import LearnerEvent


def apply(db: DBSession, meta: dict | None, *, user_id: str, book_id: str, session_id: str | None) -> None:
    try:
        db.add(
            LearnerEvent(
                user_id=user_id,
                book_id=book_id,
                session_id=session_id,
                verb="respondeu_turno",
                object=meta or {},
            )
        )
        db.commit()
    except Exception:
        db.rollback()
