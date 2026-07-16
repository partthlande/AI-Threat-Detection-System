from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/risk",

    tags=["Risk Distribution"]

)

@router.post("/generate")
def generate(

    db: Session = Depends(get_db)

):

    return crud.generate_risk_distribution(db)