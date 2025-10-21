from sqlalchemy import Column, Integer, String, DateTime, Text, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    score = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    solutions = relationship("Solution", back_populates="user")

class Task(Base):
    __tablename__ = "tasks"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String, nullable=False)  # Web, Crypto, Reverse, etc.
    difficulty = Column(String, nullable=False)  # Easy, Medium, Hard
    points = Column(Integer, nullable=False)
    flag = Column(String, nullable=False)
    file_url = Column(String, nullable=True)  # Ссылка на файл задачи
    hint = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    solutions = relationship("Solution", back_populates="task")

class Solution(Base):
    __tablename__ = "solutions"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    task_id = Column(Integer, ForeignKey("tasks.id"))
    flag = Column(String, nullable=False)
    solved_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="solutions")
    task = relationship("Task", back_populates="solutions")