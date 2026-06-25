from fastapi import APIRouter, Depends
from sqlmodel import Session, select

import joblib

from app.database import get_session
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown

from app.ai.dataset import generate_dataset
from app.ai.shap_explainer import explain_equipment
from app.ai.anomaly_detector import (
    detect_anomalies
)

from app.ai.rul_predictor import (
    calculate_rul
)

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

            "equipment_id":
                row["equipment_id"],

            "equipment_name":
                row["equipment_name"],

            "department":
                row["department"],

            "status":
                row["status"],

            "installation_date":
                row["installation_date"],

            "location":
                row["location"],

            "manufacturer":
                row["manufacturer"],

            "risk_score":
                risk_score,

            "risk_level":
                risk_level,

            "recommendation":
                recommendation,

            "age_days":
                row["age_days"],

            "maintenance_count":
                row["maintenance_count"],

            "breakdown_count":
                row["breakdown_count"],

            "total_downtime":
                row["total_downtime"],

            "avg_downtime":
                row["avg_downtime"],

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
                "date":
                    m.date,

                "maintenance_type":
                    m.maintenance_type,

                "remarks":
                    m.remarks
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


@router.get("/shap/{equipment_id}")
def get_shap_explanation(
    equipment_id: int
):

    df = generate_dataset()

    equipment = df[
        df["equipment_id"] == equipment_id
    ]

    if equipment.empty:

        return {
            "error":
                "Equipment not found"
        }

    features = equipment[[

        "age_days",

        "maintenance_count",

        "breakdown_count",

        "total_downtime",

        "avg_downtime",

        "days_since_last_maintenance",

        "days_since_last_breakdown"

    ]]

    shap_values = explain_equipment(
        features
    )

    values = shap_values[0, :, 1]

    result = []

    for i, feature in enumerate(
        features.columns
    ):

        result.append({

            "feature":
                feature,

            "impact":
                round(
                    float(values[i]),
                    4
                )

        })

    result.sort(
        key=lambda x:
        abs(x["impact"]),
        reverse=True
    )

    return result


@router.get("/anomalies")
def get_anomalies():

    df = detect_anomalies()

    anomalies = df[
        df["anomaly"] == -1
    ]

    results = []

    for _, row in anomalies.iterrows():

        results.append({

            "equipment_id":
                row["equipment_id"],

            "equipment_name":
                row["equipment_name"],

            "department":
                row["department"],

            "status":
                row["status"],

            "breakdown_count":
                row["breakdown_count"],

            "total_downtime":
                row["total_downtime"],

            "days_since_last_breakdown":
                row[
                    "days_since_last_breakdown"
                ]

        })

    return results


@router.get("/rul")
def get_rul():

    results = calculate_rul()

    results.sort(
        key=lambda x:
        x["rul_days"]
    )

    return results