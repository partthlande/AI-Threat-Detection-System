from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/summary",

    tags=["Incident Summary"]

)

@router.get("/{incident_id}")

def get_summary(

    incident_id:int,

    db:Session=Depends(get_db)

):

    return crud.get_incident_summary(

        db,

        incident_id

    )