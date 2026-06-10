from sqlmodel import SQLModel


class InventoryCreate(SQLModel):
    item_name: str
    category: str

    quantity: int
    minimum_quantity: int

    unit_price: float

    supplier: str
    location: str


class InventoryUpdate(SQLModel):
    item_name: str
    category: str

    quantity: int
    minimum_quantity: int

    unit_price: float

    supplier: str
    location: str



    