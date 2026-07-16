from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas

from database import SessionLocal

router = APIRouter(
    prefix="/threat",
    tags=["Threat Intelligence"]
)


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post(
    "/create",
    response_model=schemas.ThreatResponse
)

def create_threat(

    threat: schemas.ThreatCreate,

    db: Session = Depends(get_db)

):

    return crud.create_threat(db, threat)


@router.get(
    "/all",
    response_model=list[schemas.ThreatResponse]
)

def get_all(

    db: Session = Depends(get_db)

):

    return crud.get_threats(db)

@router.get("/search")
def search_threats(

    severity: str = None,

    threat_type: str = None,

    ip_address: str = None,

    db: Session = Depends(get_db)

):

    return crud.search_threats(
        db,
        severity,
        threat_type,
        ip_address
    )