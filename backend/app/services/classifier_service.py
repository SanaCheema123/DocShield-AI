class DocumentClassifier:

    @staticmethod
    def classify(text: str):

        text = text.lower()

        if any(word in text for word in [
            "invoice",
            "invoice no",
            "invoice number",
            "bill to"
        ]):
            return "Invoice"

        elif any(word in text for word in [
            "receipt",
            "cash",
            "payment received",
            "thank you"
        ]):
            return "Receipt"

        elif any(word in text for word in [
            "certificate",
            "awarded",
            "certify",
            "completion"
        ]):
            return "Certificate"

        elif any(word in text for word in [
            "resume",
            "curriculum vitae",
            "education",
            "experience",
            "skills"
        ]):
            return "Resume"

        elif any(word in text for word in [
            "identity",
            "national id",
            "passport",
            "date of birth"
        ]):
            return "ID Card"

        elif any(word in text for word in [
            "account number",
            "statement",
            "balance",
            "withdrawal",
            "deposit"
        ]):
            return "Bank Statement"

        return "Unknown"