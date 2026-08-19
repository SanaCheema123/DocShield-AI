import re


class FraudDetectionService:

    @staticmethod
    def analyze(text: str):

        score = 0
        reasons = []

        text_lower = text.lower().strip()

        # -----------------------------
        # Empty OCR
        # -----------------------------
        if len(text_lower) == 0:
            return {
                "fraud_score": 95,
                "status": "High Risk",
                "reasons": ["No readable text detected."]
            }

        # -----------------------------
        # Very small amount of text
        # -----------------------------
        word_count = len(text_lower.split())

        if word_count < 10:
            score += 35
            reasons.append("Very little readable text.")

        elif word_count < 25:
            score += 15
            reasons.append("Limited document content.")

        # -----------------------------
        # Date Detection
        # -----------------------------
        date_patterns = [
            r"\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b",
            r"\b\d{1,2}\s+[A-Za-z]+\s+\d{4}\b",
            r"\b[A-Za-z]+\s+\d{1,2},\s+\d{4}\b"
        ]

        date_found = any(re.search(pattern, text) for pattern in date_patterns)

        if not date_found:
            score += 15
            reasons.append("No valid date detected.")

        # -----------------------------
        # Amount Detection
        # -----------------------------
        amount_patterns = [
            r"\$\s?\d+(?:,\d{3})*(?:\.\d{2})?",
            r"Rs\.?\s?\d+(?:,\d{3})*",
            r"PKR\s?\d+(?:,\d{3})*",
            r"\b\d+\.\d{2}\b"
        ]

        amount_found = any(re.search(pattern, text) for pattern in amount_patterns)

        if not amount_found:
            score += 15
            reasons.append("No monetary amount found.")

        # -----------------------------
        # Receipt / Invoice Keywords
        # -----------------------------
        important_words = [
            "invoice",
            "receipt",
            "total",
            "amount",
            "tax",
            "subtotal"
        ]

        found = sum(word in text_lower for word in important_words)

        if found < 2:
            score += 15
            reasons.append("Few financial keywords detected.")

        # -----------------------------
        # Suspicious Words
        # -----------------------------
        suspicious_words = [
            "sample",
            "fake",
            "dummy",
            "copy",
            "edited",
            "photoshop",
            "duplicate",
            "invalid",
            "demo",
            "test"
        ]

        for word in suspicious_words:

            if word in text_lower:
                score += 20
                reasons.append(f"Suspicious keyword found: {word}")

        # -----------------------------
        # OCR Noise
        # -----------------------------
        if "????" in text or "###" in text:
            score += 20
            reasons.append("OCR produced abnormal symbols.")

        # -----------------------------
        # Clamp score
        # -----------------------------
        score = max(0, min(score, 100))

        # -----------------------------
        # Risk Level
        # -----------------------------
        if score < 25:
            status = "Verified"

        elif score < 55:
            status = "Medium Risk"

        else:
            status = "High Risk"

        # -----------------------------
        # Default reason
        # -----------------------------
        if not reasons:
            reasons.append("No major anomalies detected.")

        return {
            "fraud_score": score,
            "status": status,
            "reasons": reasons
        }