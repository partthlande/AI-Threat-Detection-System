from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

import crud
import schemas

from database import SessionLocal

router = APIRouter(
    prefix="/mitre",
    tags=["MITRE Mapping"]
)


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post(
    "/create",
    response_model=schemas.MitreResponse
)

def create_mapping(

    mitre: schemas.MitreCreate,

    db: Session = Depends(get_db)

):

    return crud.create_mitre(db, mitre)


@router.get(
    "/all",
    response_model=list[schemas.MitreResponse]
)

def get_all(

    db: Session = Depends(get_db)

):

    return crud.get_mitre(db)