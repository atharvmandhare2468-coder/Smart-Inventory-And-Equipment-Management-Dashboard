from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models.equipment import Equipment
from app.schemas.equipment import EquipmentCreate, EquipmentUpdate
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown
import pandas as pd
import tempfile

from fastapi.responses import FileResponse

router = APIRouter()


@router.post("/")
def create_equipment(
    equipment: EquipmentCreate,
    session: Session = Depends(get_session)
):
    item = Equipment(
        equipment_name=equipment.equipment_name,
        department=equipment.department,
        status=equipment.status,
        installation_date=equipment.installation_date,
        location=equipment.location,
        manufacturer=equipment.manufacturer
    )

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.get("/")
def get_equipment(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Equipment)
    ).all()

    return items


@router.put("/{equipment_id}")
def update_equipment(
    equipment_id: int,
    equipment: EquipmentUpdate,
    session: Session = Depends(get_session)
):
    item = session.get(Equipment, equipment_id)

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Equipment not found"
        )

    item.equipment_name = equipment.equipment_name
    item.department = equipment.department
    item.status = equipment.status
    item.installation_date = equipment.installation_date
    item.location = equipment.location
    item.manufacturer = equipment.manufacturer

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.delete("/{equipment_id}")
def delete_equipment(
    equipment_id: int,
    session: Session = Depends(get_session)
):
    item = session.get(Equipment, equipment_id)

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Equipment not found"
        )

    session.delete(item)
    session.commit()

    return {
        "message": "Equipment deleted successfully"
    }


@router.get("/dashboard/summary")
def equipment_dashboard(
    session: Session = Depends(get_session)
):
    equipment = session.exec(
        select(Equipment)
    ).all()

    maintenance = session.exec(
        select(Maintenance)
    ).all()

    breakdowns = session.exec(
        select(Breakdown)
    ).all()

    total_equipment = len(equipment)

    active_equipment = sum(
        1 for item in equipment
        if item.status.lower() == "active"
    )

    maintenance_records = len(maintenance)

    breakdown_records = len(breakdowns)

    total_downtime_hours = sum(
        item.downtime_hours
        for item in breakdowns
    )

    return {
        "total_equipment": total_equipment,
        "active_equipment": active_equipment,
        "maintenance_records": maintenance_records,
        "breakdown_records": breakdown_records,
        "total_downtime_hours": total_downtime_hours
    }


@router.get("/dashboard/reliability")
def equipment_reliability(
    session: Session = Depends(get_session)
):
    equipment = session.exec(
        select(Equipment)
    ).all()

    breakdowns = session.exec(
        select(Breakdown)
    ).all()

    result = []

    for eq in equipment:

        eq_breakdowns = [
            b for b in breakdowns
            if b.equipment_id == eq.id
        ]

        result.append({
            "equipment_name": eq.equipment_name,
            "breakdown_count": len(eq_breakdowns),
            "downtime_hours": sum(
                b.downtime_hours
                for b in eq_breakdowns
            )
        })

    return result


@router.get("/export/excel")
def export_equipment_excel(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Equipment)
    ).all()

    data = []

    for item in items:
        data.append({
            "ID": item.id,
            "Equipment Name": item.equipment_name,
            "Department": item.department,
            "Status": item.status,
            "Installation Date": item.installation_date,
            "Location": item.location,
            "Manufacturer": item.manufacturer
        })

    df = pd.DataFrame(data)

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".xlsx"
    )

    df.to_excel(
        temp_file.name,
        index=False
    )

    return FileResponse(
        temp_file.name,
        media_type=
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        filename="Equipment_Report.xlsx"
    )


