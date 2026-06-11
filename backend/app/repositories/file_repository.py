from sqlalchemy.orm import Session

from app.models.file_model import FileModel


class FileRepository:
    def __init__(self, db: Session):
        self.db = db

    def create(self, file_model: FileModel) -> FileModel:
        self.db.add(file_model)
        self.db.flush()
        self.db.refresh(file_model)
        return file_model
