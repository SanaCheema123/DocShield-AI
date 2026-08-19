from sqlalchemy.orm import Session
from app.models.document import Document


class HistoryService:

    @staticmethod
    def get_all_documents(db: Session):
        return db.query(Document).order_by(Document.id.desc()).all()