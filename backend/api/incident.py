from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
import schemas

from database import get_db

router = APIRouter(
    prefix="/incident",
    tags=["Incidents"]
)

# ==========================================================
# CREATE INCIDENT
# ==========================================================

@router.post(
    "/create",
    response_model=schemas.IncidentResponse
)
def create_incident(
    incident: schemas.IncidentCreate,
    db: Session = Depends(get_db)
):

    return crud.create_incident(
        db,
        incident
    )


# ==========================================================
# GET ALL INCIDENTS
# ==========================================================

@router.get("/all")
def get_all_incidents(
    db: Session = Depends(get_db)
):

    return crud.get_incidents(db)


# ==========================================================
# UPDATE INCIDENT STATUS
# ==========================================================

@router.put("/incident/{incident_id}/status")
def update_status(
    incident_id: int,
    request: schemas.IncidentStatusUpdate,
    db: Session = Depends(get_db)
):

    return crud.update_incident_status(
        db,
        incident_id,
        request.status
    )


# ==========================================================
# SEARCH INCIDENTS
# ==========================================================

@router.get("/incident/search")
def search_incidents(
    risk_level: str = None,
    status: str = None,
    prediction: str = None,
    db: Session = Depends(get_db)
):

    return crud.search_incidents(
        db,
        risk_level,
        status,
        prediction
    )


# ==========================================================
# CLOSE INCIDENT
# ==========================================================

@router.post(
    "/close",
    response_model=schemas.IncidentClosureResponse
)
def close_incident(
    closure: schemas.IncidentClosureCreate,
    db: Session = Depends(get_db)
):

    return crud.close_incident(
        db,
        closure
    )