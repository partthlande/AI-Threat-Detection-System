from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
from database import get_db

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard Live"]
)


@router.get("/live-incidents")
def get_live_incidents(
    db: Session = Depends(get_db)
):
    return crud.get_live_incidents(db)


@router.get("/executive")
def get_executive_dashboard(
    db: Session = Depends(get_db)
):
    return crud.get_executive_dashboard(db)


@router.get("/analysts")
def get_analyst_dashboard(
    db: Session = Depends(get_db)
):
    return crud.get_analyst_dashboard(db)