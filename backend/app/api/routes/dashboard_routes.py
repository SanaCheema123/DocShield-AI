from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.dashboard_service import DashboardService

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)


@router.get("/")
def dashboard(db: Session = Depends(get_db)):
    return DashboardService.get_dashboard(db)


@router.get("/history")
def history(db: Session = Depends(get_db)):
    return DashboardService.get_history(db)


@router.get("/manual-review")
def manual_review(db: Session = Depends(get_db)):
    return DashboardService.get_manual_review(db)