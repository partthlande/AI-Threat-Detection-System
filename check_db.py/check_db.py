from sqlalchemy import create_engine
import pandas as pd

DATABASE_URL = "postgresql://postgres:1234@localhost:5432/threat_db"

engine = create_engine(DATABASE_URL)

tables = [
    "incidents",
    "security_tickets",
    "executive_reports",
    "incident_response_log",
    "incident_lifecycle",
    "incident_timeline",
    "analyst_performance",
    "threat_statistics",
    "low_risk_events"
]

for table in tables:
    try:
        df = pd.read_sql(
            f"SELECT * FROM {table}",
            engine
        )

        print(
            f"{table} = {len(df)} rows"
        )

    except Exception as e:

        print(
            f"{table} = NOT FOUND"
        )