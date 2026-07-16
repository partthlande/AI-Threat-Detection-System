from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas

from database import get_db

router = APIRouter(
    prefix="/tickets",
    tags=["Security Tickets"]
)


@router.post("/create", response_model=schemas.TicketResponse)
def create_ticket(
    ticket: schemas.TicketCreate,
    db: Session = Depends(get_db)
):
    return crud.create_ticket(db, ticket)


@router.get("/all")
def get_all_tickets(
    db: Session = Depends(get_db)
):
    return crud.get_tickets(db)

@router.get("/search")
def search_tickets(

    priority: str = None,

    assigned_team: str = None,

    status: str = None,

    db: Session = Depends(get_db)

):

    return crud.search_tickets(
        db,
        priority,
        assigned_team,
        status
    )