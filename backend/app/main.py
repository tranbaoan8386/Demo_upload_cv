from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text

from app.database import SessionLocal
from app.routers.file_router import router as file_router

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(file_router)


@app.get("/")
def health_check():
    return {"message": "FastAPI is running"}


@app.get("/health/db")
def check_db():
    db = SessionLocal()
    try:
        result = db.execute(text("SELECT 1;")).scalar_one()

        return {
            "status": "ok",
            "database": "connected",
            "result": result,
        }

    except Exception:
        return {
            "status": "error",
            "database": "disconnected",
        }
    finally:
        db.close()
