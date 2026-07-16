from fastapi import APIRouter,Depends
from sqlalchemy.orm import Session

import crud
import schemas

from database import get_db

router=APIRouter(

prefix="/threat-intel",

tags=["Threat Intelligence"]

)

@router.post("/add")

def add_intel(

request:schemas.ThreatIntelCreate,

db:Session=Depends(get_db)

):

    return crud.add_threat_intelligence(

        db,

        request

    )

@router.get("/{incident_id}")

def get_intel(

incident_id:int,

db:Session=Depends(get_db)

):

    return crud.get_threat_intelligence(

        db,

        incident_id

    )