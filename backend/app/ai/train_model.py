import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix
)


# Load dataset
df = pd.read_csv(
    "equipment_failure_dataset.csv"
)

# Features
X = df[
    [
        "age_days",
        "maintenance_count",
        "breakdown_count",
        "total_downtime",
        "avg_downtime",
        "days_since_last_maintenance",
        "days_since_last_breakdown"
    ]
]

# Target
y = df["failure_risk"]

# Train/Test Split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)

# Model
model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

# Train
model.fit(
    X_train,
    y_train
)

# Predictions
y_pred = model.predict(X_test)

print("\nAccuracy:")
print(
    accuracy_score(
        y_test,
        y_pred
    )
)

print("\nConfusion Matrix:")
print(
    confusion_matrix(
        y_test,
        y_pred
    )
)

print("\nClassification Report:")
print(
    classification_report(
        y_test,
        y_pred
    )
)

print("\nFeature Importance:")

importance_df = pd.DataFrame({
    "Feature": X.columns,
    "Importance": model.feature_importances_
})

importance_df = importance_df.sort_values(
    by="Importance",
    ascending=False
)

print(
    importance_df
)

# Save Model
joblib.dump(
    model,
    "app/ai/models/failure_model.pkl"
)

joblib.dump(
    list(X.columns),
    "app/ai/models/feature_columns.pkl"
)

print(
    "\nModel saved successfully!"
)