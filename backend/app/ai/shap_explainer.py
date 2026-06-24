import joblib
import shap
import pandas as pd


model = joblib.load(
    "app/ai/models/failure_model.pkl"
)

explainer = shap.TreeExplainer(model)


def explain_equipment(features_df):

    shap_values = explainer.shap_values(
        features_df
    )

    return shap_values