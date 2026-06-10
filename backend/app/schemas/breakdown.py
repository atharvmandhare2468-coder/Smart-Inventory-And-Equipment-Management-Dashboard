from sqlmodel import SQLModel


class BreakdownCreate(SQLModel):
    equipment_id: int

    breakdown_date: str

    cause: str

    downtime_hours: float

    resolution: str


class BreakdownUpdate(SQLModel):
    equipment_id: int

    breakdown_date: str

    cause: str

    downtime_hours: float

    resolution: str