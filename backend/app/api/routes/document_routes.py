from fastapi import APIRouter
from fastapi import UploadFile, File, Depends

from sqlalchemy.orm import Session
from app.schemas.analysis_schema import AnalysisResponse

from app.core.database import get_db

from app.schemas.document_schema import DocumentResponse
from app.models.document import Document

from app.services.document_service import DocumentService

router = APIRouter(
    prefix="/documents",
    tags=["Documents"]
)


@router.post(
    "/upload",
    response_model=AnalysisResponse
)
def upload_document(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):

    return DocumentService.save_document(file, db)
@router.get("/")
def get_documents(db: Session = Depends(get_db)):
    return db.query(Document).order_by(Document.id.desc()).all()


@router.get("/{document_id}")
def get_document(document_id: int, db: Session = Depends(get_db)):
    return db.query(Document).filter(
        Document.id == document_id
    ).first()