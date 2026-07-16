from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import db_models
import schemas

from database import SessionLocal

router = APIRouter(
    prefix="/lifecycle",
    tags=["Incident Lifecycle"]
)


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()


@router.post("/add")
def add_lifecycle(

    lifecycle: schemas.LifecycleCreate,

    db: Session = Depends(get_db)

):

    return crud.add_lifecycle_event(

        db,

        lifecycle.incident_id,

        lifecycle.stage,

        lifecycle.updated_by,

        lifecycle.remarks

    )


@router.get("/{incident_id}")
def get_lifecycle(

    incident_id: int,

    db: Session = Depends(get_db)

):

    return (

        db.query(db_models.IncidentLifecycle)

        .filter(

            db_models.IncidentLifecycle.incident_id == incident_id

        )

        .all()

    )