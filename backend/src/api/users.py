from fastapi import APIRouter
from pydantic import BaseModel, EmailStr
from typing import List

router = APIRouter()

class UserCreate(BaseModel):
    email: EmailStr
    name: str

class UserResponse(BaseModel):
    id: int
    email: str
    name: str

@router.post("/", response_model=UserResponse)
async def create_user(user: UserCreate):
    return {
        "id": 1,
        "email": user.email,
        "name": user.name
    }

@router.get("/", response_model=List[UserResponse])
async def list_users():
    return [
        {"id": 1, "email": "test@example.com", "name": "Test User"}
    ]

@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: int):
    return {
        "id": user_id,
        "email": "test@example.com",
        "name": "Test User"
    }
