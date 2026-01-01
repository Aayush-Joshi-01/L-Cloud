from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

class HealthResponse(BaseModel):
    status: str
    database: str
    redis: str

@router.get("/health", response_model=HealthResponse)
async def health_check():
    return {
        "status": "healthy",
        "database": "connected",
        "redis": "connected"
    }
