from fastapi import APIRouter, UploadFile, File, HTTPException, Depends
from sqlmodel import Session, select
import pandas as pd

from app.database import get_session
from app.models.equipment import Equipment
from app.models.inventory import Inventory
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown


def normalize_date(value, field_name):
    try:
        date = pd.to_datetime(
            value,
            errors="raise"
        )

        return date.strftime("%Y-%m-%d")

    except Exception:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid {field_name}: {value}"
        )
    

router = APIRouter(
    prefix="/import",
    tags=["Import"]
)

@router.get("/")
def import_home():
    return {
        "message": "Import Router Working"
    }


@router.post("/equipment")
async def import_equipment(
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    filename = file.filename.lower()

    # Read uploaded file
    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(file.file)

        elif filename.endswith(".xlsx"):
            df = pd.read_excel(file.file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and XLSX files are supported."
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error reading file: {str(e)}"
        )

    # Required columns
    required_columns = [
        "equipment_name",
        "department",
        "status",
        "installation_date",
        "location",
        "manufacturer"
    ]

    # Validate columns
    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise HTTPException(
            status_code=400,
            detail=f"Missing columns: {missing_columns}"
        )

    imported = 0
    duplicates_skipped = 0

    for _, row in df.iterrows():

        equipment_name = str(row["equipment_name"]).strip()
        department = str(row["department"]).strip()
        installation_date = normalize_date(
    row["installation_date"],
    "installation_date"
)

        existing = session.exec(
            select(Equipment).where(
                Equipment.equipment_name == equipment_name,
                Equipment.department == department,
                Equipment.installation_date == installation_date
            )
        ).first()

        if existing:
            duplicates_skipped += 1
            continue

        equipment = Equipment(
            equipment_name=equipment_name,
            department=department,
            status=str(row["status"]).strip(),
            installation_date=installation_date,
            location=str(row["location"]).strip(),
            manufacturer=str(row["manufacturer"]).strip()
        )

        session.add(equipment)
        imported += 1

    session.commit()

    return {
        "message": "Import completed",
        "rows_imported": imported,
        "duplicates_skipped": duplicates_skipped
    }


@router.post("/inventory")
async def import_inventory(
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    filename = file.filename.lower()

    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(file.file)

        elif filename.endswith(".xlsx"):
            df = pd.read_excel(file.file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and XLSX files are supported."
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error reading file: {str(e)}"
        )

    required_columns = [
        "item_name",
        "category",
        "quantity",
        "minimum_quantity",
        "unit_price",
        "supplier",
        "location"
    ]

    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise HTTPException(
            status_code=400,
            detail=f"Missing columns: {missing_columns}"
        )

    imported = 0
    duplicates_skipped = 0

    for _, row in df.iterrows():

        item_name = str(row["item_name"]).strip()
        category = str(row["category"]).strip()

        existing = session.exec(
            select(Inventory).where(
                Inventory.item_name == item_name,
                Inventory.category == category
            )
        ).first()

        if existing:
            duplicates_skipped += 1
            continue

        item = Inventory(
            item_name=item_name,
            category=category,
            quantity=int(row["quantity"]),
            minimum_quantity=int(row["minimum_quantity"]),
            unit_price=float(row["unit_price"]),
            supplier=str(row["supplier"]).strip(),
            location=str(row["location"]).strip()
        )

        session.add(item)
        imported += 1

    session.commit()

    return {
        "message": "Import completed",
        "rows_imported": imported,
        "duplicates_skipped": duplicates_skipped
    }


@router.post("/maintenance")
async def import_maintenance(
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    filename = file.filename.lower()

    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(file.file)

        elif filename.endswith(".xlsx"):
            df = pd.read_excel(file.file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and XLSX files are supported."
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error reading file: {str(e)}"
        )

    required_columns = [
        "equipment_id",
        "maintenance_type",
        "date",
        "remarks"
    ]

    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise HTTPException(
            status_code=400,
            detail=f"Missing columns: {missing_columns}"
        )

    imported = 0
    duplicates_skipped = 0

    for _, row in df.iterrows():

        equipment_id = int(row["equipment_id"])
        maintenance_type = str(
            row["maintenance_type"]
        ).strip()

        date = normalize_date(
    row["date"],
    "date"
)  

        existing = session.exec(
            select(Maintenance).where(
                Maintenance.equipment_id == equipment_id,
                Maintenance.maintenance_type == maintenance_type,
                Maintenance.date == date
            )
        ).first()

        if existing:
            duplicates_skipped += 1
            continue

        item = Maintenance(
            equipment_id=equipment_id,
            maintenance_type=maintenance_type,
            date=date,
            remarks=str(
                row["remarks"]
            ).strip()
        )

        session.add(item)
        imported += 1

    session.commit()

    return {
        "message": "Import completed",
        "rows_imported": imported,
        "duplicates_skipped": duplicates_skipped
    }


@router.post("/breakdown")
async def import_breakdown(
    file: UploadFile = File(...),
    session: Session = Depends(get_session)
):
    filename = file.filename.lower()

    try:
        if filename.endswith(".csv"):
            df = pd.read_csv(file.file)

        elif filename.endswith(".xlsx"):
            df = pd.read_excel(file.file)

        else:
            raise HTTPException(
                status_code=400,
                detail="Only CSV and XLSX files are supported."
            )

    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Error reading file: {str(e)}"
        )

    required_columns = [
        "equipment_id",
        "breakdown_date",
        "cause",
        "downtime_hours",
        "resolution"
    ]

    missing_columns = [
        col for col in required_columns
        if col not in df.columns
    ]

    if missing_columns:
        raise HTTPException(
            status_code=400,
            detail=f"Missing columns: {missing_columns}"
        )

    imported = 0
    duplicates_skipped = 0

    for _, row in df.iterrows():

        equipment_id = int(row["equipment_id"])
        breakdown_date = normalize_date(
    row["breakdown_date"],
    "breakdown_date"
)

        cause = str(
            row["cause"]
        ).strip()

        existing = session.exec(
            select(Breakdown).where(
                Breakdown.equipment_id == equipment_id,
                Breakdown.breakdown_date == breakdown_date,
                Breakdown.cause == cause
            )
        ).first()

        if existing:
            duplicates_skipped += 1
            continue

        item = Breakdown(
            equipment_id=equipment_id,
            breakdown_date=breakdown_date,
            cause=cause,
            downtime_hours=float(
                row["downtime_hours"]
            ),
            resolution=str(
                row["resolution"]
            ).strip()
        )

        session.add(item)
        imported += 1

    session.commit()

    return {
        "message": "Import completed",
        "rows_imported": imported,
        "duplicates_skipped": duplicates_skipped
    }







