from typing import Optional
from sqlmodel import SQLModel, Field


class Maintenance(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    equipment_id: int

    maintenance_type: str

    date: str

    remarks: str







    