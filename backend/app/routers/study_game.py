import random

import httpx
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app import study_game
from app.deps import get_current_uid, get_db, get_owned_study
from app.models import StudyCard
from app.schemas import (
    StudyCardAnswer,
    StudyCardAnswerRead,
    StudyCardRead,
    StudyGameRoundRead,
    StudyGameState,
    StudyGameUpdate,
)

router = APIRouter(prefix="/api/studies", tags=["study-game"])


def _get_owned_card(db: Session, study_id: str, card_id: str, uid: str) -> StudyCard:
    # Mesmo padrão de posse que get_owned_book (app/deps.py).
    card = (
        db.query(StudyCard)
        .filter(StudyCard.id == card_id, StudyCard.study_id == study_id, StudyCard.user_id == uid)
        .first()
    )
    if not card:
        raise HTTPException(status_code=404, detail="Cartão não encontrado")
    return card


@router.get("/{study_id}/game", response_model=StudyGameState)
def get_game(study_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    study = get_owned_study(db, study_id, uid)
    return study_game.game_state(db, study)


@router.patch("/{study_id}/game", response_model=StudyGameState)
def update_game(
    study_id: str,
    payload: StudyGameUpdate,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    study = get_owned_study(db, study_id, uid)
    study_game.update_game(study, level=payload.level, chapter_id=payload.chapter_id)
    db.commit()
    db.refresh(study)
    return study_game.game_state(db, study)


@router.post("/{study_id}/game/round", response_model=StudyGameRoundRead)
def start_round(study_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    """Monta uma ronda para o capítulo e nível actuais: revisões vencidas +
    cartões novos já guardados; só chama a IA se faltarem cartões — reentrar
    num estudo reaproveita o que já foi gerado."""
    study = get_owned_study(db, study_id, uid)
    cards, level, missing = study_game.pick_round(db, study)

    generated = 0
    warning = None
    if missing > 0:
        try:
            new_cards = study_game.generate_cards(
                db, study, study_game.current_chapter_id(study), level,
                max(missing, study_game.GENERATE_BATCH),
            )
            generated = len(new_cards)
            cards += new_cards[:missing]
        except (httpx.HTTPError, ValueError) as err:
            # ValueError cobre JSON inválido na resposta do modelo.
            if not cards:
                detail = err.response.status_code if isinstance(err, httpx.HTTPStatusError) else err
                raise HTTPException(status_code=502, detail=f"A IA não conseguiu gerar os cartões ({detail}).")
            warning = "A IA não respondeu — esta ronda usa só os cartões já guardados."

    random.shuffle(cards)
    return {"game": study_game.game_state(db, study), "cards": cards, "generated": generated, "warning": warning}


@router.post("/{study_id}/cards/{card_id}/answer", response_model=StudyCardAnswerRead)
def answer_card(
    study_id: str,
    card_id: str,
    payload: StudyCardAnswer,
    db: Session = Depends(get_db),
    uid: str = Depends(get_current_uid),
):
    study = get_owned_study(db, study_id, uid)
    card = _get_owned_card(db, study_id, card_id, uid)

    if card.kind == "escolha_multipla":
        if payload.choice is None or not (0 <= payload.choice < len(card.options or [])):
            raise HTTPException(status_code=400, detail="Escolha inválida.")
        # O backend decide se está certo — não confia no cliente.
        correct = payload.choice == card.correct_index
    else:
        if payload.correct is None:
            raise HTTPException(status_code=400, detail="Indica se sabias a resposta.")
        correct = payload.correct

    change = study_game.record_answer(db, study, card, correct, payload.choice)
    db.refresh(study)
    return {"card": card, "correct": correct, "game": study_game.game_state(db, study), "level_change": change}


@router.get("/{study_id}/cards", response_model=list[StudyCardRead])
def list_cards(study_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    get_owned_study(db, study_id, uid)
    return (
        db.query(StudyCard)
        .filter(StudyCard.study_id == study_id, StudyCard.user_id == uid)
        .order_by(StudyCard.created_at.desc())
        .all()
    )


@router.delete("/{study_id}/cards/{card_id}", status_code=204)
def delete_card(study_id: str, card_id: str, db: Session = Depends(get_db), uid: str = Depends(get_current_uid)):
    """Remove um cartão mal gerado (pergunta ambígua, resposta errada)."""
    get_owned_study(db, study_id, uid)
    card = _get_owned_card(db, study_id, card_id, uid)
    db.delete(card)
    db.commit()
    return None
