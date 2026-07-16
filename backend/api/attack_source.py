from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

import crud
import schemas

from database import get_db

router = APIRouter(

    prefix="/attack-source",

    tags=["Attack Source"]

)


@router.post("/capture")

def capture_source(

    request: schemas.AttackSourceCreate,

    db: Session = Depends(get_db)

):

    return crud.capture_attack_source(

        db,

        request

    )


@router.get("/{incident_id}")

def get_source(

    incident_id: int,

    db: Session = Depends(get_db)

):

    return crud.get_attack_source(

        db,

        incident_id

    )