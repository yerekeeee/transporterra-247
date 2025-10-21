from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import os

from database import get_db, engine, Base
from models import User, Task, UserTask, UserScore
from schemas import UserCreate, UserResponse, TaskResponse, TaskCreate, FlagSubmit, ScoreResponse
from auth import get_current_user, create_access_token, verify_password, get_password_hash
from config import settings

# Создаем таблицы
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="CyberCore CTF Platform",
    description="Платформа для обучения кибербезопасности",
    version="1.0.0"
)

# CORS настройки
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Статические файлы
app.mount("/static", StaticFiles(directory="static"), name="static")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

@app.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    # Проверяем, существует ли пользователь
    db_user = db.query(User).filter(User.username == user.username).first()
    if db_user:
        raise HTTPException(
            status_code=400,
            detail="Пользователь с таким именем уже существует"
        )
    
    # Создаем нового пользователя
    hashed_password = get_password_hash(user.password)
    db_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    
    return UserResponse(
        id=db_user.id,
        username=db_user.username,
        email=db_user.email,
        score=0,
        solved_tasks=0
    )

@app.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Неверное имя пользователя или пароль",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = create_access_token(data={"sub": user.username})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/me", response_model=UserResponse)
def read_users_me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    # Подсчитываем очки и решенные задачи
    solved_tasks = db.query(UserTask).filter(UserTask.user_id == current_user.id).count()
    total_score = db.query(UserScore).filter(UserScore.user_id == current_user.id).first()
    score = total_score.score if total_score else 0
    
    return UserResponse(
        id=current_user.id,
        username=current_user.username,
        email=current_user.email,
        score=score,
        solved_tasks=solved_tasks
    )

@app.get("/tasks", response_model=List[TaskResponse])
def get_tasks(
    category: Optional[str] = None,
    difficulty: Optional[str] = None,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    query = db.query(Task)
    
    if category:
        query = query.filter(Task.category == category)
    if difficulty:
        query = query.filter(Task.difficulty == difficulty)
    
    tasks = query.all()
    
    # Проверяем, какие задачи решены пользователем
    solved_task_ids = set()
    if current_user:
        solved_tasks = db.query(UserTask).filter(UserTask.user_id == current_user.id).all()
        solved_task_ids = {task.task_id for task in solved_tasks}
    
    result = []
    for task in tasks:
        is_solved = task.id in solved_task_ids
        result.append(TaskResponse(
            id=task.id,
            title=task.title,
            description=task.description,
            category=task.category,
            difficulty=task.difficulty,
            points=task.points,
            is_solved=is_solved,
            file_url=task.file_url
        ))
    
    return result

@app.get("/tasks/{task_id}", response_model=TaskResponse)
def get_task(task_id: int, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    # Проверяем, решена ли задача
    is_solved = False
    if current_user:
        solved_task = db.query(UserTask).filter(
            UserTask.user_id == current_user.id,
            UserTask.task_id == task_id
        ).first()
        is_solved = solved_task is not None
    
    return TaskResponse(
        id=task.id,
        title=task.title,
        description=task.description,
        category=task.category,
        difficulty=task.difficulty,
        points=task.points,
        is_solved=is_solved,
        file_url=task.file_url
    )

@app.post("/tasks/{task_id}/submit")
def submit_flag(task_id: int, flag_data: FlagSubmit, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Задача не найдена")
    
    # Проверяем, не решена ли уже задача
    existing_solution = db.query(UserTask).filter(
        UserTask.user_id == current_user.id,
        UserTask.task_id == task_id
    ).first()
    
    if existing_solution:
        raise HTTPException(status_code=400, detail="Задача уже решена")
    
    # Проверяем флаг
    if flag_data.flag.strip() == task.flag.strip():
        # Задача решена!
        user_task = UserTask(
            user_id=current_user.id,
            task_id=task_id,
            solved_at=datetime.utcnow()
        )
        db.add(user_task)
        
        # Обновляем счет пользователя
        user_score = db.query(UserScore).filter(UserScore.user_id == current_user.id).first()
        if not user_score:
            user_score = UserScore(user_id=current_user.id, score=0)
            db.add(user_score)
        
        user_score.score += task.points
        db.commit()
        
        return {"message": "Правильный флаг! Задача решена.", "points": task.points}
    else:
        raise HTTPException(status_code=400, detail="Неверный флаг")

@app.get("/leaderboard", response_model=List[ScoreResponse])
def get_leaderboard(db: Session = Depends(get_db)):
    scores = db.query(UserScore, User).join(User).order_by(UserScore.score.desc()).limit(50).all()
    
    result = []
    for i, (score, user) in enumerate(scores, 1):
        solved_tasks = db.query(UserTask).filter(UserTask.user_id == user.id).count()
        result.append(ScoreResponse(
            rank=i,
            username=user.username,
            score=score.score,
            solved_tasks=solved_tasks
        ))
    
    return result

@app.get("/")
def root():
    return {"message": "CyberCore CTF Platform API", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)