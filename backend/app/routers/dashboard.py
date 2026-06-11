from fastapi import APIRouter, Depends
from sqlmodel import Session, select

from app.database import get_session
from app.models.inventory import Inventory
from app.models.equipment import Equipment
from app.models.maintenance import Maintenance
from app.models.breakdown import Breakdown
from fastapi.responses import FileResponse
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
import tempfile



router = APIRouter()


@router.get("/summary")
def get_dashboard_summary(
    session: Session = Depends(get_session)
):

    total_inventory = len(
        session.exec(
            select(Inventory)
        ).all()
    )

    total_equipment = len(
        session.exec(
            select(Equipment)
        ).all()
    )

    maintenance_items = session.exec(
        select(Maintenance)
    ).all()

    total_maintenance = len(
        maintenance_items
    )

    breakdown_items = session.exec(
        select(Breakdown)
    ).all()

    total_breakdowns = len(
        breakdown_items
    )

    total_downtime_hours = sum(
        item.downtime_hours
        for item in breakdown_items
    )

    mttr = (
        total_downtime_hours /
        total_breakdowns
        if total_breakdowns > 0
        else 0
    )

    return {
        "total_inventory":
            total_inventory,

        "total_equipment":
            total_equipment,

        "total_maintenance":
            total_maintenance,

        "total_breakdowns":
            total_breakdowns,

        "total_downtime_hours":
            total_downtime_hours,

        "mttr":
            round(mttr, 2)
    }

@router.get("/equipment-status")
def get_equipment_status(
    session: Session = Depends(get_session)
):
    equipment_items = session.exec(
        select(Equipment)
    ).all()

    status_count = {}

    for item in equipment_items:

        status = item.status

        status_count[status] = (
            status_count.get(status, 0) + 1
        )

    return [
        {
            "name": status,
            "value": count
        }
        for status, count
        in status_count.items()
    ]


@router.get("/breakdown-causes")
def get_breakdown_causes(
    session: Session = Depends(get_session)
):
    breakdowns = session.exec(
        select(Breakdown)
    ).all()

    cause_count = {}

    for item in breakdowns:

        cause = item.cause

        cause_count[cause] = (
            cause_count.get(cause, 0) + 1
        )

    return [
        {
            "cause": cause,
            "count": count
        }
        for cause, count
        in cause_count.items()
    ]



@router.get("/downtime-trend")
def get_downtime_trend(
    session: Session = Depends(get_session)
):
    breakdowns = session.exec(
        select(Breakdown)
    ).all()

    trend = {}

    for item in breakdowns:

        date = item.breakdown_date

        trend[date] = (
            trend.get(date, 0)
            + item.downtime_hours
        )

    return [
        {
            "date": date,
            "hours": hours
        }
        for date, hours
        in sorted(trend.items())
    ]

@router.get("/export/pdf")
def export_dashboard_pdf(
    session: Session = Depends(get_session)
):
    total_inventory = len(
        session.exec(select(Inventory)).all()
    )

    total_equipment = len(
        session.exec(select(Equipment)).all()
    )

    maintenance_items = session.exec(
        select(Maintenance)
    ).all()

    total_maintenance = len(
        maintenance_items
    )

    breakdown_items = session.exec(
        select(Breakdown)
    ).all()

    total_breakdowns = len(
        breakdown_items
    )

    total_downtime_hours = sum(
        item.downtime_hours
        for item in breakdown_items
    )

    mttr = (
        total_downtime_hours /
        total_breakdowns
        if total_breakdowns > 0
        else 0
    )

    temp_file = tempfile.NamedTemporaryFile(
        delete=False,
        suffix=".pdf"
    )

    doc = SimpleDocTemplate(
        temp_file.name
    )

    styles = getSampleStyleSheet()

    elements = []

    elements.append(
        Paragraph(
            "<b>SMART INVENTORY & EQUIPMENT MANAGEMENT DASHBOARD</b>",
            styles["Title"]
        )
    )

    elements.append(Spacer(1, 20))

    elements.append(
        Paragraph(
            f"Total Inventory: {total_inventory}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Total Equipment: {total_equipment}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Total Maintenance: {total_maintenance}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Total Breakdowns: {total_breakdowns}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"Downtime Hours: {total_downtime_hours}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"MTTR: {round(mttr, 2)} hrs",
            styles["Normal"]
        )
    )

    doc.build(elements)

    return FileResponse(
        temp_file.name,
        media_type="application/pdf",
        filename="Dashboard_Report.pdf"
    )