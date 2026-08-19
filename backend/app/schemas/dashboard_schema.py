from pydantic import BaseModel


class DashboardStats(BaseModel):
    total_documents: int
    verified_documents: int
    suspicious_documents: int
    average_fraud_score: float