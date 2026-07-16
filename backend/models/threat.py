from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from backend.core.db import Base

class Threat(Base):
    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)
    ip_address = Column(String)
    threat_type = Column(String)
    severity = Column(String)
    timestamp = Column(DateTime, default=datetime.utcnow)