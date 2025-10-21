from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    username: str
    email: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    score: int
    solved_tasks: int
    
    class Config:
        from_attributes = True

class TaskBase(BaseModel):
    title: str
    description: str
    category: str
    difficulty: str
    points: int

class TaskCreate(TaskBase):
    flag: str
    file_url: Optional[str] = None

class TaskResponse(TaskBase):
    id: int
    is_solved: bool
    file_url: Optional[str] = None
    
    class Config:
        from_attributes = True

class FlagSubmit(BaseModel):
    flag: str

class ScoreResponse(BaseModel):
    rank: int
    username: str
    score: int
    solved_tasks: int