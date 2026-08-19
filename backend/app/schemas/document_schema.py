from pydantic import BaseModel
from datetime import datetime


class DocumentResponse(BaseModel):

    id: int
    filename: str
    document_type: str
    extracted_text: str
    fraud_score: float
    fraud_status: str
    status: str
    uploaded_at: datetime

    class Config:
        from_attributes = True