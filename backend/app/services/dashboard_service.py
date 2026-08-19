from sqlalchemy.orm import Session
from sqlalchemy import func

from app.models.document import Document


class DashboardService:

    @staticmethod
    def get_dashboard(db: Session):

        total = db.query(Document).count()

        verified = db.query(Document).filter(
            Document.fraud_status == "Verified"
        ).count()

        medium = db.query(Document).filter(
            Document.fraud_status == "Medium Risk"
        ).count()

        high = db.query(Document).filter(
            Document.fraud_status == "High Risk"
        ).count()

        avg_score = db.query(
            func.avg(Document.fraud_score)
        ).scalar()

        recent = (
            db.query(Document)
            .order_by(Document.id.desc())
            .limit(5)
            .all()
        )

        return {
            "total_documents": total,
            "verified": verified,
            "medium_risk": medium,
            "high_risk": high,
            "average_score": round(avg_score or 0, 2),
            "recent_documents": recent,
        }

    @staticmethod
    def get_history(db: Session):

        return (
            db.query(Document)
            .order_by(Document.id.desc())
            .all()
        )

    @staticmethod
    def get_manual_review(db: Session):

        return (
            db.query(Document)
            .filter(Document.fraud_score >= 50)
            .order_by(Document.fraud_score.desc())
            .all()
        )