import os
import shutil

from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.document import Document
from app.services.classifier_service import DocumentClassifier
from app.services.fraud_detection_service import FraudDetectionService
from app.services.ocr_service import OCRService


class DocumentService:

    @staticmethod
    def save_document(file, db: Session):

        os.makedirs(settings.UPLOAD_FOLDER, exist_ok=True)

        file_path = os.path.join(settings.UPLOAD_FOLDER, file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        extension = os.path.splitext(file.filename)[1].lower()

        extracted_text = ""

        if extension in [".png", ".jpg", ".jpeg"]:
            extracted_text = OCRService.extract_text(file_path)

        analysis = FraudDetectionService.analyze(extracted_text)
        document_type = DocumentClassifier.classify(extracted_text)
        document = Document(

            filename=file.filename,

            document_type=document_type,

            extracted_text=extracted_text,

            fraud_score=analysis["fraud_score"],

            fraud_status=analysis["status"],

            fraud_reasons="\n".join(analysis["reasons"]),

            status="Analysis Complete"

)

        db.add(document)
        db.commit()
        db.refresh(document)

        return document