from sqlalchemy.orm import Session
from models import User, Task, Solution
from schemas import UserCreate, SolutionCreate
from auth import get_password_hash

def create_user(db: Session, email: str, username: str, hashed_password: str):
    db_user = User(email=email, username=username, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_user_by_email(db: Session, email: str):
    return db.query(User).filter(User.email == email).first()

def get_user_by_id(db: Session, user_id: int):
    return db.query(User).filter(User.id == user_id).first()

def create_solution(db: Session, solution: SolutionCreate, user_id: int):
    db_solution = Solution(
        user_id=user_id,
        task_id=solution.task_id,
        flag=solution.flag
    )
    db.add(db_solution)
    db.commit()
    db.refresh(db_solution)
    return db_solution

def get_user_solutions(db: Session, user_id: int):
    return db.query(Solution).filter(Solution.user_id == user_id).all()

def get_all_tasks(db: Session, category: str = None, difficulty: str = None):
    query = db.query(Task)
    if category:
        query = query.filter(Task.category == category)
    if difficulty:
        query = query.filter(Task.difficulty == difficulty)
    return query.all()

def get_task_by_id(db: Session, task_id: int):
    return db.query(Task).filter(Task.id == task_id).first()