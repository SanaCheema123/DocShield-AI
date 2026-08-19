from pydantic import BaseModel


class AnalysisResponse(BaseModel):

    id: int
    filename: str
    document_type: str

    fraud_score: float
    fraud_status: str

    fraud_reasons: str

    extracted_text: str

    status: str