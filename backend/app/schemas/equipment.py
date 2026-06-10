from sqlmodel import SQLModel


class EquipmentCreate(SQLModel):
    equipment_name: str
    department: str

    status: str

    installation_date: str

    location: str
    manufacturer: str


class EquipmentUpdate(SQLModel):
    equipment_name: str
    department: str

    status: str

    installation_date: str

    location: str
    manufacturer: str




    