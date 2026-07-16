from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/dashboard-summary",

    tags=["Dashboard Summary"]

)

@router.post("/generate")
def generate(

    db: Session = Depends(get_db)

):

    return crud.generate_dashboard_summary(db)

@router.get("/stats")

def dashboard_stats(

    db: Session = Depends(get_db)

):

    return crud.dashboard_stats(db)


@router.get("/executive")

def executive_dashboard(

    db: Session = Depends(get_db)

):

    return crud.get_executive_dashboard(db)

@router.get("/live-incidents")

def live_incidents(

    db: Session = Depends(get_db)

):

    return crud.get_live_incidents(db)