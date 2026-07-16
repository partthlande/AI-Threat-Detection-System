from pydantic import BaseModel, ConfigDict


# ===================================
# INCIDENT
# ===================================

class IncidentCreate(BaseModel):

    description: str

    prediction: str

    confidence: float

    score: float

    risk_score: int

    risk_level: str

    incident_category: str

    business_impact: str

    status: str


class IncidentResponse(IncidentCreate):

    incident_id: int

    model_config = ConfigDict(from_attributes=True)


# ===================================
# SECURITY TICKET
# ===================================

class TicketCreate(BaseModel):

    incident_id: int

    priority: str

    assigned_team: str

    assigned_analyst: str

    status: str


class TicketResponse(TicketCreate):

    ticket_id: int

    model_config = ConfigDict(from_attributes=True)

# ==========================
# MITRE MAPPING SCHEMAS
# ==========================

class MitreCreate(BaseModel):

    incident_id: int

    prediction: str

    attack_id: str

    tactic: str

    technique: str

    severity: str


class MitreResponse(MitreCreate):

    mapping_id: int

    class Config:
        from_attributes = True

# ==========================
# THREAT SCHEMAS
# ==========================

class ThreatCreate(BaseModel):

    ip_address: str

    threat_type: str

    severity: str


class ThreatResponse(ThreatCreate):

    id: int

    class Config:
        from_attributes = True

class IncidentStatusUpdate(BaseModel):
    status: str

# ===================================
# INCIDENT TIMELINE
# ===================================

class TimelineCreate(BaseModel):

    incident_id: int

    event: str

# ===================================
# INCIDENT LIFECYCLE
# ===================================

class LifecycleCreate(BaseModel):

    incident_id: int

    stage: str

    updated_by: str

    remarks: str

# ===================================
# ANALYST ACTIVITY
# ===================================

class AnalystActivityCreate(BaseModel):

    incident_id: int

    analyst: str

    activity: str

# ==========================
# INCIDENT CLOSURE
# ==========================

class IncidentClosureCreate(BaseModel):

    incident_id: int

    closed_by: str

    closure_reason: str

    resolution: str


class IncidentClosureResponse(IncidentClosureCreate):

    closure_id: int

    model_config = ConfigDict(from_attributes=True)

class InvestigationNoteCreate(BaseModel):

    incident_id:int

    analyst:str

    note:str

class IOCCreate(BaseModel):

    incident_id:int

    ioc_type:str

    ioc_value:str

    severity:str

class ThreatIntelCreate(BaseModel):

    incident_id:int

    ip_address:str

    country:str

    city:str

    reputation:str

    confidence:int

    threat_source:str

class IncidentSummaryCreate(BaseModel):

    incident_id:int

    summary:str

    generated_by:str

class AIRecommendationCreate(BaseModel):

    incident_id:int

    recommendation:str

    generated_by:str

class InvestigationNoteCreate(BaseModel):

    incident_id:int

    analyst:str

    note:str

class AttackSourceCreate(BaseModel):

    incident_id: int

    ip_address: str