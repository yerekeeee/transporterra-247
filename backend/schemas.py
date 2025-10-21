from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class UserBase(BaseModel):
    username: str
    email: EmailStr

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    score: int
    solved_tasks: int
    
    class Config:
        from_attributes = True

class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    category: str
    difficulty: str
    points: int
    file_url: Optional[str] = None
    hint: Optional[str] = None
    created_at: datetime
    
    class Config:
        from_attributes = True

class SolutionCreate(BaseModel):
    task_id: int
    flag: str

class SolutionResponse(BaseModel):
    id: int
    task_id: int
    user_id: int
    flag: str
    solved_at: datetime
    points: int
    
    class Config:
        from_attributes = True