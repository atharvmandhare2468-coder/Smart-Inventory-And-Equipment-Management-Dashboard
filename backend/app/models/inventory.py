from typing import Optional
from sqlmodel import SQLModel, Field


class Inventory(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)

    item_name: str
    category: str

    quantity: int
    minimum_quantity: int

    unit_price: float

    supplier: str
    location: str