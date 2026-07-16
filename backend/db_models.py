from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import Text
from sqlalchemy import Numeric
from sqlalchemy import DateTime
from sqlalchemy.sql import func
from datetime import datetime

from database import Base


# ==========================
# INCIDENT MODEL
# ==========================

class Incident(Base):

    __tablename__ = "incidents"

    incident_id = Column(Integer, primary_key=True, index=True)

    description = Column(Text)

    prediction = Column(String(150))

    confidence = Column(Numeric)

    score = Column(Numeric)

    risk_score = Column(Integer)

    risk_level = Column(String(50))

    incident_category = Column(String(100))

    business_impact = Column(Text)

    status = Column(String(30))

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


# ==========================
# SECURITY TICKET MODEL
# ==========================

class SecurityTicket(Base):

    __tablename__ = "security_tickets"

    ticket_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    priority = Column(String(30))

    assigned_team = Column(String(100))

    assigned_analyst = Column(String(100))

    status = Column(String(30))

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


# ==========================
# MITRE MAPPING MODEL
# ==========================

class MitreMapping(Base):

    __tablename__ = "mitre_mapping"

    mapping_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    prediction = Column(String(150))

    attack_id = Column(String(20))

    tactic = Column(String(100))

    technique = Column(String(200))

    severity = Column(String(50))

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


# ==========================
# THREAT MODEL
# ==========================

class Threat(Base):

    __tablename__ = "threats"

    id = Column(Integer, primary_key=True, index=True)

    ip_address = Column(String(100))

    threat_type = Column(String(100))

    severity = Column(String(50))

    timestamp = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


# ==========================
# INCIDENT TIMELINE MODEL
# ==========================

class IncidentTimeline(Base):

    __tablename__ = "incident_timeline"

    timeline_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    event = Column(String(200))

    event_time = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )


# ==========================
# INCIDENT LIFECYCLE MODEL
# ==========================

class IncidentLifecycle(Base):

    __tablename__ = "incident_lifecycle"

    lifecycle_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    stage = Column(String(50))

    updated_by = Column(String(100))

    remarks = Column(Text)

    updated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

# ==========================
# ANALYST ACTIVITY
# ==========================

class AnalystActivity(Base):

    __tablename__ = "analyst_activity"

    activity_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    analyst = Column(String(100))

    activity = Column(String(200))

    activity_time = Column(

        DateTime(timezone=True),

        server_default=func.now()

    )

# ==========================
# INCIDENT CLOSURE
# ==========================

class IncidentClosure(Base):

    __tablename__ = "incident_closure"

    closure_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    closed_by = Column(String(100))

    closure_reason = Column(Text)

    resolution = Column(Text)

    closed_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

# ==========================
# EXECUTIVE REPORT
# ==========================

class ExecutiveReport(Base):

    __tablename__ = "executive_reports"

    report_id = Column(Integer, primary_key=True, index=True)

    generated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    total_incidents = Column(Integer)

    critical_incidents = Column(Integer)

    open_incidents = Column(Integer)

    total_tickets = Column(Integer)

    summary = Column(Text)

# ==========================
# THREAT ANALYTICS
# ==========================

class ThreatAnalytics(Base):

    __tablename__ = "threat_analytics"

    analytics_id = Column(Integer, primary_key=True, index=True)

    threat_type = Column(String(100))

    total_detected = Column(Integer)

    critical_count = Column(Integer)

    high_count = Column(Integer)

    medium_count = Column(Integer)

    low_count = Column(Integer)

    generated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

# ==========================
# SOC METRICS
# ==========================

class SOCMetrics(Base):

    __tablename__ = "soc_metrics"

    metric_id = Column(Integer, primary_key=True, index=True)

    total_incidents = Column(Integer)

    closed_incidents = Column(Integer)

    open_incidents = Column(Integer)

    critical_incidents = Column(Integer)

    mttr = Column(Numeric)

    generated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

# ==========================
# RISK DISTRIBUTION
# ==========================

class RiskDistribution(Base):

    __tablename__ = "risk_distribution"

    distribution_id = Column(Integer, primary_key=True, index=True)

    critical_count = Column(Integer)

    high_count = Column(Integer)

    medium_count = Column(Integer)

    low_count = Column(Integer)

    generated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

# ==========================
# DASHBOARD SUMMARY
# ==========================

class DashboardSummary(Base):

    __tablename__ = "dashboard_summary"

    summary_id = Column(Integer, primary_key=True, index=True)

    total_incidents = Column(Integer)

    total_tickets = Column(Integer)

    total_threats = Column(Integer)

    critical_incidents = Column(Integer)

    open_incidents = Column(Integer)

    generated_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
class InvestigationNote(Base):

    __tablename__ = "investigation_notes"

    note_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    analyst = Column(String)

    note = Column(Text)

    created_at = Column(DateTime, default=datetime.utcnow)

class IndicatorOfCompromise(Base):

    __tablename__ = "indicators_of_compromise"

    ioc_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    ioc_type = Column(String)

    ioc_value = Column(Text)

    severity = Column(String)

    reputation = Column(String)

    confidence = Column(Integer)

    source = Column(String)

    status = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)
class ThreatIntelligence(Base):

    __tablename__ = "threat_intelligence"

    threat_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    ip_address = Column(String)

    country = Column(String)

    city = Column(String)

    reputation = Column(String)

    confidence = Column(Integer)

    threat_source = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)

class IncidentSummary(Base):

    __tablename__ = "incident_summary"

    summary_id = Column(Integer, primary_key=True, index=True)

    incident_id = Column(Integer)

    summary = Column(Text)

    generated_by = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)

class AIRecommendation(Base):

    __tablename__ = "ai_recommendations"

    recommendation_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    incident_id = Column(Integer)

    recommendation = Column(Text)

    generated_by = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )

class AttackSource(Base):

    __tablename__ = "attack_source"

    source_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    incident_id = Column(Integer)

    ip_address = Column(String)

    country = Column(String)

    state = Column(String)

    city = Column(String)

    latitude = Column(String)

    longitude = Column(String)

    isp = Column(String)

    organization = Column(String)

    timezone = Column(String)

    created_at = Column(
        DateTime,
        default=datetime.utcnow
    )