from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/analytics",

    tags=["Threat Analytics"]

)

@router.post("/generate")
def generate(db: Session = Depends(get_db)):

    return crud.generate_threat_analytics(db)