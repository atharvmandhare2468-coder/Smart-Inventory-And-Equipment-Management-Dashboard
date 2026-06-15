from fastapi import FastAPI
from app.routers import inventory
from app.database import create_db_and_tables
from app.models.inventory import Inventory
from app.routers import equipment
from app.models.equipment import Equipment
from app.routers import maintenance
from app.models.maintenance import Maintenance
from app.routers import breakdown
from app.models.breakdown import Breakdown
from app.routers import dashboard
from app.routers import import_router
from fastapi.middleware.cors import CORSMiddleware
from app.routers import ai_router



app = FastAPI(
    title="Smart Inventory & Equipment Management Dashboard",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5174",
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

app.include_router(
    inventory.router,
    prefix="/inventory",
    tags=["Inventory"]
)

app.include_router(
    equipment.router,
    prefix="/equipment",
    tags=["Equipment"]
)

app.include_router(
    maintenance.router,
    prefix="/maintenance",
    tags=["Maintenance"]
)

app.include_router(
    breakdown.router,
    prefix="/breakdown",
    tags=["Breakdown"]
)


app.include_router(
    dashboard.router,
    prefix="/dashboard",
    tags=["Dashboard"]
)

app.include_router(
    import_router.router,
    tags=["Import"]
)

app.include_router(
    ai_router.router,
    prefix="/ai",
    tags=["AI"]
)

@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }






































