from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, select

import pandas as pd
from fastapi.responses import FileResponse
import tempfile

from app.database import get_session
from app.models.inventory import Inventory
from app.schemas.inventory import InventoryCreate, InventoryUpdate

router = APIRouter()


# CREATE INVENTORY ITEM
@router.post("/")
def create_inventory(
    inventory: InventoryCreate,
    session: Session = Depends(get_session)
):
    item = Inventory(
        item_name=inventory.item_name,
        category=inventory.category,
        quantity=inventory.quantity,
        minimum_quantity=inventory.minimum_quantity,
        unit_price=inventory.unit_price,
        supplier=inventory.supplier,
        location=inventory.location
    )

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


# GET ALL INVENTORY ITEMS
@router.get("/")
def get_inventory(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Inventory)
    ).all()

    return items


# UPDATE INVENTORY ITEM
@router.put("/{item_id}")
def update_inventory(
    item_id: int,
    inventory: InventoryUpdate,
    session: Session = Depends(get_session)
):
    item = session.get(Inventory, item_id)

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found"
        )

    item.item_name = inventory.item_name
    item.category = inventory.category

    item.quantity = inventory.quantity
    item.minimum_quantity = inventory.minimum_quantity

    item.unit_price = inventory.unit_price

    item.supplier = inventory.supplier
    item.location = inventory.location

    session.add(item)
    session.commit()
    session.refresh(item)

    return item


# DELETE INVENTORY ITEM
@router.delete("/{item_id}")
def delete_inventory(
    item_id: int,
    session: Session = Depends(get_session)
):
    item = session.get(Inventory, item_id)

    if item is None:
        raise HTTPException(
            status_code=404,
            detail="Item not found"
        )

    session.delete(item)
    session.commit()

    return {
        "message": "Item deleted successfully"
    }


# DASHBOARD SUMMARY
@router.get("/dashboard/summary")
def inventory_summary(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Inventory)
    ).all()

    total_items = len(items)

    total_quantity = sum(
        item.quantity for item in items
    )

    low_stock_count = sum(
        1 for item in items
        if item.quantity < item.minimum_quantity
    )

    total_inventory_value = sum(
        item.quantity * item.unit_price
        for item in items
    )

    return {
        "total_items": total_items,
        "total_quantity": total_quantity,
        "low_stock_count": low_stock_count,
        "total_inventory_value": total_inventory_value
    }


@router.get("/dashboard/low-stock")
def low_stock_items(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Inventory)
    ).all()

    low_stock = [
        {
            "item_name": item.item_name,
            "quantity": item.quantity,
            "minimum_quantity": item.minimum_quantity
        }
        for item in items
        if item.quantity < item.minimum_quantity
    ]

    return low_stock


@router.get("/dashboard/category-distribution")
def category_distribution(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Inventory)
    ).all()

    categories = {}

    for item in items:
        categories[item.category] = (
            categories.get(item.category, 0)
            + item.quantity
        )

    return categories


@router.get("/export/excel")
def export_inventory_excel(
    session: Session = Depends(get_session)
):
    items = session.exec(
        select(Inventory)
    ).all()

    data = []

    for item in items:
        data.append({
    "ID": item.id,
    "Item Name": item.item_name,
    "Category": item.category,
    "Quantity": item.quantity,
    "Minimum Quantity": item.minimum_quantity,
    "Unit Price": item.unit_price,
    "Supplier": item.supplier,
    "Location": item.location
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
        media_type=
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        filename="Inventory_Report.xlsx"
    )   



