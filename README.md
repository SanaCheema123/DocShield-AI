# 🛡️ DocShield AI
[screen-capture (1).webm](https://github.com/user-attachments/assets/16c63a4a-b3a2-4893-9a19-f763e7356543)

> AI-powered Document Forgery & Fraud Detection System

DocShield AI is an intelligent document verification platform that analyzes uploaded documents using OCR and AI-based fraud detection techniques. The system extracts text from documents, classifies document types, detects suspicious patterns, calculates a fraud risk score, and provides a verification report through a modern React dashboard.

---

# Features

- Upload PDF and image documents
- OCR-based text extraction (EasyOCR)
- Automatic document classification
- AI-based fraud risk scoring
- Fraud detection reasons and explanations
- Verification dashboard
- Document history
- Analytics dashboard
- Manual review queue
- PostgreSQL database integration
- REST API built with FastAPI

---

# Tech Stack

## Frontend

- React.js
- Vite
- Axios
- CSS Modules
- Material UI Icons
- Recharts

---

## Backend

- FastAPI
- SQLAlchemy
- PostgreSQL
- EasyOCR
- Pillow
- pdf2image
- Uvicorn
- Pydantic

---

# Project Structure

```
DocShield_AI
│
├── backend
│   ├── app
│   │   ├── api
│   │   ├── core
│   │   ├── models
│   │   ├── schemas
│   │   ├── services
│   │   ├── uploads
│   │   └── main.py
│   │
│   ├── requirements.txt
│   └── .env
│
└── frontend
    ├── src
    │   ├── components
    │   ├── pages
    │   ├── services
    │   ├── assets
    │   └── App.jsx
    │
    └── package.json
```

---

# System Workflow

```
Document Upload
        │
        ▼
Save Document
        │
        ▼
OCR Extraction (EasyOCR)
        │
        ▼
Document Classification
        │
        ▼
Fraud Detection Engine
        │
        ▼
Fraud Score Generation
        │
        ▼
Store Results in PostgreSQL
        │
        ▼
Dashboard & Verification Report
```

---

# Fraud Detection Logic

The current fraud detection engine evaluates documents using rule-based analysis, including:

- Missing readable text
- Insufficient extracted content
- Missing dates
- Missing monetary values
- Suspicious keywords
- Fraud score calculation
- Risk categorization

Risk Levels:

- **0–20** → Low Risk
- **21–50** → Medium Risk
- **51–100** → High Risk

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/DocShield_AI.git
cd DocShield_AI
```

---

## 2. Backend Setup

Create Virtual Environment

```bash
python -m venv venv
```

Activate

Windows

```bash
venv\Scripts\activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```

Configure Environment

Create a `.env` file

```
DATABASE_URL=postgresql://username:password@localhost:5432/docshield
APP_NAME=DocShield AI
APP_VERSION=1.0.0
UPLOAD_FOLDER=app/uploads
```

Run FastAPI

```bash
uvicorn app.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

Swagger Documentation

```
http://127.0.0.1:8000/docs
```

---

## 3. Frontend Setup

Install Packages

```bash
npm install
```

Run

```bash
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# API Endpoints

## Dashboard

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/dashboard` | Dashboard statistics |
| GET | `/dashboard/history` | Verification history |
| GET | `/dashboard/manual-review` | High-risk documents |

---

## Documents

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/documents/upload` | Upload and analyze document |

---

# Database

The system stores:

- Filename
- Document Type
- OCR Extracted Text
- Fraud Score
- Fraud Status
- Fraud Reasons
- Verification Status

---

# Dashboard Modules

- Dashboard Overview
- Upload & Verify
- Verification Report
- Document History
- Analytics
- Manual Review
- Settings

---

# Future Improvements

- Metadata analysis
- Image tampering detection
- Signature verification
- QR code validation
- Digital watermark detection
- Deep Learning-based fraud detection
- Transformer-based document understanding
- User authentication
- Role-based access control
- Export reports as PDF

---

# Authors

Developed as an Artificial Intelligence academic project.

---

# License

This project is intended for educational and research purposes.
