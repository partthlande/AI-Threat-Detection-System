from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import db_models
import schemas

from database import SessionLocal

router = APIRouter(
    prefix="/timeline",
    tags=["Incident Timeline"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# =====================================
# Add Timeline Event
# =====================================

@router.post("/add")
def add_timeline_event(
    timeline: schemas.TimelineCreate,
    db: Session = Depends(get_db)
):

    return crud.add_timeline_event(
        db,
        timeline.incident_id,
        timeline.event
    )


# =====================================
# Get Timeline
# =====================================

@router.get("/{incident_id}")
def get_incident_timeline(
    incident_id: int,
    db: Session = Depends(get_db)
):

    timeline = (
        db.query(db_models.IncidentTimeline)
        .filter(
            db_models.IncidentTimeline.incident_id == incident_id
        )
        .all()
    )

    return timeline