from typing import Optional
from sqlmodel import SQLModel, Field


class Equipment(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    equipment_name: str
    department: str

    status: str

    installation_date: str

    location: str
    manufacturer: str


    