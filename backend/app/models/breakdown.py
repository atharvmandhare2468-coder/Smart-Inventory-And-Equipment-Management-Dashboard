from typing import Optional
from sqlmodel import SQLModel, Field


class Breakdown(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    equipment_id: int

    breakdown_date: str

    cause: str

    downtime_hours: float

    resolution: str