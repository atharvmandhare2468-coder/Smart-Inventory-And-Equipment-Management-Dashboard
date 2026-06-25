from app.ai.dataset import generate_dataset


def calculate_rul():

    df = generate_dataset()

    results = []

    for _, row in df.iterrows():

        penalty = (
            row["breakdown_count"] * 8
            + row["total_downtime"] * 1.5
            + row["age_days"] / 50
        )

        estimated_rul = max(
            int(365 - penalty),
            1
        )

        health_score = round(
            (estimated_rul / 365) * 100,
            1
        )

        results.append({

            "equipment_id":
                row["equipment_id"],

            "equipment_name":
                row["equipment_name"],

            "department":
                row["department"],

            "rul_days":
                estimated_rul,

            "health_score":
                health_score

        })

    return results