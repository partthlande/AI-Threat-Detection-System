from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas

from database import get_db

router = APIRouter(
    prefix="/analyst",
    tags=["Analyst Activity"]
)


@router.post("/add")
def add_activity(
    request: schemas.AnalystActivityCreate,
    db: Session = Depends(get_db)
):

    return crud.add_analyst_activity(

        db,

        request.incident_id,

        request.analyst,

        request.activity

    )


@router.get("/{incident_id}")
def get_activity(
    incident_id: int,
    db: Session = Depends(get_db)
):

    return crud.get_analyst_activity(
        db,
        incident_id
    )