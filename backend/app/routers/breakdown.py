from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

import pandas as pd
import tempfile

from fastapi.responses import FileResponse

from app.database import get_session
from app.models.breakdown import Breakdown
from app.schemas.breakdown import (
    BreakdownCreate,
    BreakdownUpdate
)

router = APIRouter()


@router.post("/")
def create_breakdown(
    breakdown: BreakdownCreate,
    session: Session = Depends(get_session)
):
    item = Breakdown(
        equipment_id=breakdown.equipment_id,
        breakdown_date=breakdown.breakdown_date,
        cause=breakdown.cause,
        downtime_hours=breakdown.downtime_hours,
        resolution=breakdown.resolution
    )

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.get("/")
def get_breakdowns(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Breakdown)
    ).all()

    return items


@router.put("/{breakdown_id}")
def update_breakdown(
    breakdown_id: int,
    breakdown: BreakdownUpdate,
    session: Session = Depends(get_session)
):
    item = session.get(
        Breakdown,
        breakdown_id
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Breakdown record not found"
        )

    item.equipment_id = breakdown.equipment_id
    item.breakdown_date = breakdown.breakdown_date
    item.cause = breakdown.cause
    item.downtime_hours = breakdown.downtime_hours
    item.resolution = breakdown.resolution

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


@router.delete("/{breakdown_id}")
def delete_breakdown(
    breakdown_id: int,
    session: Session = Depends(get_session)
):
    item = session.get(
        Breakdown,
        breakdown_id
    )

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Breakdown record not found"
        )

    session.delete(item)
    session.commit()

    return {
        "message": "Breakdown record deleted successfully"
    }

@router.get("/export/excel")
def export_breakdown_excel(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Breakdown)
    ).all()

    data = []

    for item in items:
        data.append({
            "ID": item.id,
            "Equipment ID": item.equipment_id,
            "Breakdown Date": item.breakdown_date,
            "Cause": item.cause,
            "Downtime Hours": item.downtime_hours,
            "Resolution": item.resolution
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
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        filename="Breakdown_Report.xlsx"
    )