from datetime import datetime
import pandas as pd

from sqlmodel import Session, select

from app.database import engine
from app.models.equipment import Equipment
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown


def generate_dataset():

    today = datetime.today()

    with Session(engine) as session:

        equipments = session.exec(
            select(Equipment)
        ).all()

        maintenances = session.exec(
            select(Maintenance)
        ).all()

        breakdowns = session.exec(
            select(Breakdown)
        ).all()

    dataset = []

    for eq in equipments:

        eq_maintenance = [
            m for m in maintenances
            if m.equipment_id == eq.id
        ]

        eq_breakdowns = [
            b for b in breakdowns
            if b.equipment_id == eq.id
        ]

        print(
            f"Equipment: {eq.equipment_name}, "
            f"Date: '{eq.installation_date}'"
        )

        try:

            installation_date = datetime.strptime(
                eq.installation_date,
                "%Y-%m-%d"
            )

            age_days = (
                today - installation_date
            ).days

        except:

            age_days = 0

        maintenance_count = len(
            eq_maintenance
        )

        breakdown_count = len(
            eq_breakdowns
        )

        total_downtime = sum(
            b.downtime_hours
            for b in eq_breakdowns
        )

        avg_downtime = (
            total_downtime /
            breakdown_count
            if breakdown_count > 0
            else 0
        )

        if eq_maintenance:

            last_maintenance = max(
                datetime.strptime(
                    m.date,
                    "%Y-%m-%d"
                )
                for m in eq_maintenance
            )

            days_since_last_maintenance = max(
                (today - last_maintenance).days,
                0
            )

        else:

            days_since_last_maintenance = 999

        if eq_breakdowns:

            last_breakdown = max(
                datetime.strptime(
                    b.breakdown_date,
                    "%Y-%m-%d"
                )
                for b in eq_breakdowns
            )

            days_since_last_breakdown = max(
                (today - last_breakdown).days,
                0
            )

        else:

            days_since_last_breakdown = 999

        failure_risk = 1 if (
            breakdown_count >= 3
            or total_downtime >= 10
        ) else 0

        dataset.append({

            "equipment_id":
                eq.id,

            "equipment_name":
                eq.equipment_name,

            "department":
                eq.department,

            "status":
                eq.status,

            "installation_date":
                eq.installation_date,

            "location":
                eq.location,

            "manufacturer":
                eq.manufacturer,

            "age_days":
                age_days,

            "maintenance_count":
                maintenance_count,

            "breakdown_count":
                breakdown_count,

            "total_downtime":
                total_downtime,

            "avg_downtime":
                avg_downtime,

            "days_since_last_maintenance":
                days_since_last_maintenance,

            "days_since_last_breakdown":
                days_since_last_breakdown,

            "failure_risk":
                failure_risk
        })

    df = pd.DataFrame(dataset)

    print(df)

    df.to_csv(
        "equipment_failure_dataset.csv",
        index=False
    )

    print(
        "\nDataset saved as equipment_failure_dataset.csv"
    )

    return df


if __name__ == "__main__":
    generate_dataset()