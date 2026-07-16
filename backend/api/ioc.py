from fastapi import APIRouter,Depends

from sqlalchemy.orm import Session

import crud

import schemas

from database import get_db

router=APIRouter(

prefix="/ioc",

tags=["IOC"]

)

@router.post("/add")

def add_ioc(

request:schemas.IOCCreate,

db:Session=Depends(get_db)

):

    return crud.add_ioc(

        db,

        request

    )

@router.get("/{incident_id}")

def get_ioc(

incident_id:int,

db:Session=Depends(get_db)

):

    return crud.get_iocs(

        db,

        incident_id

    )