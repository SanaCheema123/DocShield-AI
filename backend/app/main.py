from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import Base, engine

from app.api.routes.document_routes import router as document_router
from app.api.routes.dashboard_routes import router as dashboard_router
from app.api.routes.history_routes import router as history_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(document_router)
app.include_router(dashboard_router)
app.include_router(history_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to DocShield AI",
        "status": "Backend Running Successfully"
    }