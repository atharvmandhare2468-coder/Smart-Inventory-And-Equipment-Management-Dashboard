from sklearn.ensemble import IsolationForest

from app.ai.dataset import generate_dataset


def detect_anomalies():

    df = generate_dataset()

    features = df[[

        "age_days",

        "maintenance_count",

        "breakdown_count",

        "total_downtime",

        "avg_downtime",

        "days_since_last_maintenance",

        "days_since_last_breakdown"

    ]]

    model = IsolationForest(
        contamination=0.20,
        random_state=42
    )

    df["anomaly"] = model.fit_predict(
        features
    )

    return df