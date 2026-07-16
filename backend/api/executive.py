from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

import crud

from database import get_db

router = APIRouter(

    prefix="/executive",

    tags=["Executive Reports"]

)

@router.post("/generate")
def generate_report(

    db: Session = Depends(get_db)

):

    return crud.generate_executive_report(db)