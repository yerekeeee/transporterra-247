from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import os
from dotenv import load_dotenv

from database import get_db, engine, Base
from models import User, Task, Solution
from schemas import UserCreate, UserResponse, TaskResponse, SolutionCreate, SolutionResponse
from auth import get_password_hash, verify_password, create_access_token, get_current_user
from crud import create_user, get_user_by_email, create_solution, get_user_solutions, get_all_tasks

load_dotenv()

# Создаем таблицы
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CTF-тренажер CyberCore",
    description="Интерактивная платформа для обучения кибербезопасности",
    version="1.0.0"
)

# Настройка CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@app.get("/")
async def root():
    return {"message": "Добро пожаловать в CTF-тренажер CyberCore!"}

@app.post("/register", response_model=UserResponse)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    # Проверяем, существует ли пользователь
    db_user = get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(
            status_code=400,
            detail="Пользователь с таким email уже зарегистрирован"
        )
    
    # Создаем нового пользователя
    hashed_password = get_password_hash(user.password)
    db_user = create_user(db, email=user.email, username=user.username, hashed_password=hashed_password)
    
    return UserResponse(
        id=db_user.id,
        username=db_user.username,
        email=db_user.email,
        score=db_user.score,
        solved_tasks=len(get_user_solutions(db, db_user.id))
    )

@app.post("/token")
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = get_user_by_email(db, email=form_data.username)
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверный email или пароль",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=30)
    access_token = create_access_token(
        data={"sub": user.email}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/me", response_model=UserResponse)
async def read_users_me(current_user: User = Depends(get_current_user)):
    return UserResponse(
        id=current_user.id,
        username=current_user.username,
        email=current_user.email,
        score=current_user.score,
        solved_tasks=len(get_user_solutions(db, current_user.id))
    )

@app.get("/tasks", response_model=List[TaskResponse])
async def get_tasks(
    category: Optional[str] = None,
    difficulty: Optional[str] = None,
    db: Session = Depends(get_db)
):
    tasks = get_all_tasks(db, category=category, difficulty=difficulty)
    return tasks

@app.post("/submit-flag", response_model=SolutionResponse)
async def submit_flag(
    solution: SolutionCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Получаем задачу
    task = db.query(Task).filter(Task.id == solution.task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    # Проверяем, не решена ли уже задача
    existing_solution = db.query(Solution).filter(
        Solution.user_id == current_user.id,
        Solution.task_id == solution.task_id
    ).first()
    
    if existing_solution:
        raise HTTPException(status_code=400, detail="Задача уже решена")
    
    # Проверяем флаг
    if solution.flag != task.flag:
        raise HTTPException(status_code=400, detail="Неверный флаг")
    
    # Создаем решение
    db_solution = create_solution(db, solution, current_user.id)
    
    # Обновляем счет пользователя
    current_user.score += task.points
    db.commit()
    
    return SolutionResponse(
        id=db_solution.id,
        task_id=db_solution.task_id,
        user_id=db_solution.user_id,
        flag=db_solution.flag,
        solved_at=db_solution.solved_at,
        points=task.points
    )

@app.get("/leaderboard")
async def get_leaderboard(db: Session = Depends(get_db)):
    users = db.query(User).order_by(User.score.desc()).limit(10).all()
    return [
        {
            "username": user.username,
            "score": user.score,
            "solved_tasks": len(get_user_solutions(db, user.id))
        }
        for user in users
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)