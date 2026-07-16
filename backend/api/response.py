from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud
from database import get_db

router = APIRouter(
    prefix="/response",
    tags=["Response Automation"]
)
@router.post("/isolate/{incident_id}")
def isolate_host(
    incident_id: int,
    db: Session = Depends(get_db)
):
    return crud.isolate_host(
        db,
        incident_id
    )
@router.post("/block-ip/{incident_id}")
def block_ip(
    incident_id:int,
    db:Session=Depends(get_db)
):
    return crud.block_ip(
        db,
        incident_id
    )
@router.post("/escalate/{incident_id}")
def escalate(
    incident_id:int,
    db:Session=Depends(get_db)
):
    return crud.escalate_incident(
        db,
        incident_id
    )
@router.post("/close/{incident_id}")
def close_incident(
    incident_id: int,
    db: Session = Depends(get_db)
):
    return crud.close_incident(
        db,
        incident_id
    )


@router.post("/reopen/{incident_id}")
def reopen_incident(
    incident_id: int,
    db: Session = Depends(get_db)
):
    return crud.reopen_incident(
        db,
        incident_id
    )