"""Migração one-off: copia os dados do Firestore (users/{uid}/{colecção})
para as tabelas Postgres do novo backend.

Uso:
    cd backend
    python scripts/migrate_from_firestore.py

Requer FIREBASE_CREDENTIALS_PATH (service account com acesso de leitura ao
Firestore) e DATABASE_URL a apontar para a base de dados Postgres de
destino, ambos lidos de backend/.env.

Os IDs dos documentos do Firestore são preservados como chave primária no
Postgres, para que `todoLists.projectId` continue a apontar para o projeto
certo depois de migrado. É seguro correr o script mais do que uma vez
(usa upsert por ID).
"""
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).resolve().parents[1]))

import firebase_admin
from firebase_admin import credentials, firestore

from app.config import settings
from app.database import Base, SessionLocal, engine
from app.models import Book, Project, Quote, Study, TodoList
from app.schemas import BookCreate, ProjectCreate, QuoteCreate, StudyCreate

RESOURCE_MAP = [
    ("books", Book, BookCreate),
    ("projects", Project, ProjectCreate),
    ("studies", Study, StudyCreate),
    ("quotes", Quote, QuoteCreate),
]


def migrate_user(uid: str, db, fs):
    user_ref = fs.collection("users").document(uid)

    for collection_name, model, schema in RESOURCE_MAP:
        docs = list(user_ref.collection(collection_name).stream())
        for doc in docs:
            data = doc.to_dict() or {}
            parsed = schema.model_validate(data).model_dump()
            created_at = data.get("createdAt")
            updated_at = data.get("updatedAt", created_at)
            row = model(id=doc.id, user_id=uid, created_at=created_at, updated_at=updated_at, **parsed)
            db.merge(row)
        print(f"  {collection_name}: {len(docs)} migrados")

    # projects já foram inseridos (flush) antes de processar as todoLists,
    # para a FK todo_lists.project_id encontrar a linha correspondente.
    db.flush()

    todo_docs = list(user_ref.collection("todoLists").stream())
    for doc in todo_docs:
        data = doc.to_dict() or {}
        created_at = data.get("createdAt")
        row = TodoList(
            id=doc.id,
            user_id=uid,
            title=data.get("title", ""),
            items=data.get("items", []),
            project_id=data.get("projectId"),
            created_at=created_at,
            updated_at=data.get("updatedAt", created_at),
        )
        db.merge(row)
    print(f"  todoLists: {len(todo_docs)} migrados")


def main():
    cred = credentials.Certificate(settings.firebase_credentials_path)
    firebase_admin.initialize_app(cred)
    fs = firestore.client()

    Base.metadata.create_all(bind=engine)  # rede de segurança caso o alembic ainda não tenha corrido

    db = SessionLocal()
    try:
        user_docs = list(fs.collection("users").stream())
        if not user_docs:
            print("Nenhum utilizador encontrado em users/ no Firestore.")
            return

        for user_doc in user_docs:
            uid = user_doc.id
            print(f"A migrar utilizador {uid}...")
            migrate_user(uid, db, fs)

        db.commit()
        print("Migração concluída.")
    finally:
        db.close()


if __name__ == "__main__":
    main()
