from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas
from database import get_db

router = APIRouter(
    prefix="/investigation",
    tags=["Investigation Notes"]
)

@router.post("/add")
def add_note(
    note: schemas.InvestigationNoteCreate,
    db: Session = Depends(get_db)
):
    return crud.add_investigation_note(
        db,
        note
    )

@router.get("/{incident_id}")
def get_note(
    incident_id: int,
    db: Session = Depends(get_db)
):
    return crud.get_notes(
        db,
        incident_id
    )