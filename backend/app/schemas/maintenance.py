from sqlmodel import SQLModel


class MaintenanceCreate(SQLModel):
    equipment_id: int

    maintenance_type: str

    date: str

    remarks: str


class MaintenanceUpdate(SQLModel):
    equipment_id: int

    maintenance_type: str

    date: str

    remarks: str


    