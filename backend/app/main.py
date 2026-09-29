from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routers import books, projects, quotes, sessions, studies, study_game, todos, tutor

app = FastAPI(title="MyTracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(books.router)
app.include_router(projects.router)
app.include_router(quotes.router)
app.include_router(studies.router)
app.include_router(todos.router)
app.include_router(tutor.router)
app.include_router(sessions.router)
app.include_router(study_game.router)


@app.get("/health")
def health():
    return {"status": "ok"}
