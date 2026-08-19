from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from datetime import datetime

from app.core.database import Base


class Document(Base):

    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)

    filename = Column(String(255), nullable=False)

    document_type = Column(String(100), default="Unknown")

    extracted_text = Column(Text)

    fraud_score = Column(Float, default=0)

    fraud_status = Column(String(50), default="Pending")

    fraud_reasons = Column(Text)

    status = Column(String(50), default="Uploaded")

    uploaded_at = Column(DateTime, default=datetime.utcnow)