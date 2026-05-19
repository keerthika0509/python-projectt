from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from models import Task
from schemas import TaskCreate

router = APIRouter(prefix="/tasks")

@router.post("/")
def create_task(task: TaskCreate, db: Session = Depends(get_db)):

    new_task = Task(title=task.title)

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return new_task


@router.get("/")
def get_tasks(db: Session = Depends(get_db)):
    return db.query(Task).all()


@router.put("/{task_id}")
def complete_task(task_id: int, db: Session = Depends(get_db)):

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    task.completed = True

    db.commit()

    return {"message": "Task completed"}


@router.delete("/{task_id}")
def delete_task(task_id: int, db: Session = Depends(get_db)):

    task = db.query(Task).filter(
        Task.id == task_id
    ).first()

    db.delete(task)
    db.commit()

    return {"message": "Task deleted"}