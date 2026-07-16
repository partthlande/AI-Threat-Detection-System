from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/recommendation",

    tags=["AI Recommendation"]

)

@router.get("/{incident_id}")

def get_recommendation(

    incident_id: int,

    db: Session = Depends(get_db)

):

    return crud.get_ai_recommendation(

        db,

        incident_id

    )