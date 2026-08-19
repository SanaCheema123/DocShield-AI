from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.services.history_service import HistoryService

router = APIRouter(
    prefix="/history",
    tags=["History"]
)


@router.get("/")
def history(db: Session = Depends(get_db)):
    return HistoryService.get_all_documents(db)