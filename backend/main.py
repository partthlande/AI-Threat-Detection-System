from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import Base, engine
from api.lifecycle import router as lifecycle_router
import db_models
from api import response
from api.recommendation import router as recommendation_router
# Routers
from api.routes import router as health_router
from api.incident import router as incident_router
from api.tickets import router as ticket_router
from api.mitre import router as mitre_router
from api.threat import router as threat_router
from api.dashboard import router as dashboard_router
from api.timeline import router as timeline_router
from api.analyst import router as analyst_router
from api.executive import router as executive_router
from api.analytics import router as analytics_router
from api.risk import router as risk_router
from api.dashboard_summary import router as dashboard_summary_router
from api.dashboard_live import router as dashboard_live_router
from api import response
from api import response
from api.investigation import router as investigation_router
from api.ioc import router as ioc_router
from api.threat_intelligence import router as threat_router
from api.summary import router as summary_router
from api import response
from api.investigation import router as investigation_router
from api.attack_source import router as attack_source_router


# Create all database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="Enterprise AI SOC",
    version="3.0"
)
# -----------------------------
# CORS Configuration
# -----------------------------
app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)

# Register routers
app.include_router(health_router)
app.include_router(incident_router)
app.include_router(ticket_router)
app.include_router(mitre_router)
app.include_router(threat_router)
app.include_router(dashboard_router)
app.include_router(timeline_router)
app.include_router(lifecycle_router)
app.include_router(analyst_router)
app.include_router(executive_router)
app.include_router(analytics_router)
app.include_router(risk_router)
app.include_router(dashboard_summary_router)
app.include_router(dashboard_live_router)
app.include_router(response.router)
app.include_router(attack_source_router)
app.include_router(investigation_router)
app.include_router(ioc_router)
app.include_router(summary_router)

app.include_router(recommendation_router)


@app.get("/")
def root():
    return {
        "project": "Enterprise AI SOC",
        "version": "3.0",
        "status": "Running"
    }