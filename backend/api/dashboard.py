from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
from database import get_db

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/stats")
def dashboard_stats(
    db: Session = Depends(get_db)
):
    return crud.dashboard_stats(db)

@router.get("/summary")
def dashboard_summary(
    db: Session = Depends(get_db)
):
    return crud.get_dashboard_summary(db)