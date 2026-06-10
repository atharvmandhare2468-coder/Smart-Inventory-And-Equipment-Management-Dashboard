from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

from app.database import get_session
from app.models.maintenance import Maintenance
from app.schemas.maintenance import (
    MaintenanceCreate,
    MaintenanceUpdate
)

router = APIRouter()


@router.post("/")
def create_maintenance(
    maintenance: MaintenanceCreate,
    session: Session = Depends(get_session)
):
    item = Maintenance(
        equipment_id=maintenance.equipment_id,
        maintenance_type=maintenance.maintenance_type,
        date=maintenance.date,
        remarks=maintenance.remarks
    )

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.get("/")
def get_maintenance(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Maintenance)
    ).all()

    return items


@router.put("/{maintenance_id}")
def update_maintenance(
    maintenance_id: int,
    maintenance: MaintenanceUpdate,
    session: Session = Depends(get_session)
):
    item = session.get(
        Maintenance,
        maintenance_id
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Maintenance record not found"
        )

    item.equipment_id = maintenance.equipment_id
    item.maintenance_type = maintenance.maintenance_type
    item.date = maintenance.date
    item.remarks = maintenance.remarks

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.delete("/{maintenance_id}")
def delete_maintenance(
    maintenance_id: int,
    session: Session = Depends(get_session)
):
    item = session.get(
        Maintenance,
        maintenance_id
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Maintenance record not found"
        )

    session.delete(item)
    session.commit()

    return {
        "message": "Maintenance record deleted successfully"
    }



