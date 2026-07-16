import requests
import db_models
import schemas


from sqlalchemy.orm import Session
def dashboard_stats(db):

    total_incidents = db.query(db_models.Incident).count()

    active_incidents = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.status != "Closed"
    ).count()

    critical = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.risk_level == "Critical"
    ).count()

    high = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.risk_level == "High"
    ).count()

    medium = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.risk_level == "Medium"
    ).count()

    low = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.risk_level == "Low"
    ).count()

    closed = db.query(
        db_models.Incident
    ).filter(
        db_models.Incident.status == "Closed"
    ).count()

    return {
        "total_incidents": total_incidents,
        "active_incidents": active_incidents,
        "critical": critical,
        "high": high,
        "medium": medium,
        "low": low,
        "closed": closed
    }


def capture_attack_source(db, request):

    try:

        response = requests.get(
            f"http://ip-api.com/json/{request.ip_address}"
        )

        data = response.json()

    except:

        data = {}

    source = db_models.AttackSource(

        incident_id=request.incident_id,

        ip_address=request.ip_address,

        country=data.get("country"),

        state=data.get("regionName"),

        city=data.get("city"),

        latitude=str(data.get("lat")),

        longitude=str(data.get("lon")),

        isp=data.get("isp"),

        organization=data.get("org"),

        timezone=data.get("timezone")

    )

    db.add(source)

    db.commit()

    db.refresh(source)

    return source


def get_attack_source(db, incident_id):

    return (

        db.query(db_models.AttackSource)

        .filter(

            db_models.AttackSource.incident_id == incident_id

        )

        .first()

    )

# ==========================================================
# GET ALL INCIDENTS
# ==========================================================

def get_incidents(db):
    return (
        db.query(db_models.Incident)
        .order_by(db_models.Incident.incident_id.desc())
        .all()
    )