from fastapi import APIRouter
import pandas as pd
import joblib
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown
from app.database import get_session
from fastapi import Depends
from sqlmodel import Session, select

from app.ai.dataset import generate_dataset

router = APIRouter()

model = joblib.load(
    "app/ai/models/failure_model.pkl"
)

feature_columns = joblib.load(
    "app/ai/models/feature_columns.pkl"
)


@router.get("/predictions")
def get_predictions():

    df = generate_dataset()

    X = df[feature_columns]

    probabilities = model.predict_proba(X)

    results = []

    for i, row in df.iterrows():

        risk_score = round(
            probabilities[i][1] * 100,
            2
        )

        if risk_score >= 70:
            risk_level = "High"
            recommendation = (
                "Schedule immediate inspection"
            )

        elif risk_score >= 40:
            risk_level = "Medium"
            recommendation = (
                "Plan preventive maintenance"
            )

        else:
            risk_level = "Low"
            recommendation = (
                "Continue monitoring"
            )

        results.append({
    "equipment_id": row["equipment_id"],
    "equipment_name": row["equipment_name"],

    "department": row["department"],
"status": row["status"],
"installation_date": row["installation_date"],
"location": row["location"],
"manufacturer": row["manufacturer"],

    "risk_score": risk_score,
    "risk_level": risk_level,
    "recommendation": recommendation,

    "age_days": row["age_days"],
    "maintenance_count": row["maintenance_count"],
    "breakdown_count": row["breakdown_count"],
    "total_downtime": row["total_downtime"],
    "avg_downtime": row["avg_downtime"],
    "days_since_last_maintenance":
        row["days_since_last_maintenance"],
    "days_since_last_breakdown":
        row["days_since_last_breakdown"]
})

    return results


@router.get("/equipment-history/{equipment_id}")
def get_equipment_history(
    equipment_id: int,
    session: Session = Depends(get_session)
):

    maintenances = session.exec(
        select(Maintenance)
        .where(
            Maintenance.equipment_id == equipment_id
        )
    ).all()

    breakdowns = session.exec(
        select(Breakdown)
        .where(
            Breakdown.equipment_id == equipment_id
        )
    ).all()

    return {
        "maintenance_history": [
            {
                "date": m.date,
                "maintenance_type":
                    m.maintenance_type,
                "remarks": m.remarks
            }
            for m in maintenances
        ],

        "breakdown_history": [
            {
                "breakdown_date":
                    b.breakdown_date,

                "cause":
                    b.cause,

                "downtime_hours":
                    b.downtime_hours,

                "resolution":
                    b.resolution
            }
            for b in breakdowns
        ]
    }