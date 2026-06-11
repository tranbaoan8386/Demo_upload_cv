import uuid

from fastapi import UploadFile
from sqlalchemy.orm import Session

from app.models.file_model import FileModel
from app.repositories.file_repository import FileRepository
from app.storage.minio_storage import MinioStorage, StorageError


class InvalidFileError(Exception):
    pass


class FileStorageError(Exception):
    pass


class FileDatabaseError(Exception):
    pass


class FileService:
    def __init__(self, db: Session):
        self.db = db
        self.repository = FileRepository(db)
        self.storage = MinioStorage()

    async def upload_file(self, file: UploadFile) -> FileModel:
        content = await file.read()
        self._validate_pdf(file, content)

        file_id = uuid.uuid4()
        object_key = f"{file_id}.pdf"

        try:
            self.storage.upload_pdf(object_key, content)
        except StorageError as exc:
            raise FileStorageError("Could not store uploaded file") from exc

        file_model = FileModel(
            id=file_id,
            filename=file.filename or object_key,
            object_key=object_key,
            bucket_name=self.storage.bucket_name,
            file_size=len(content),
            content_type="application/pdf",
            status="active",
        )

        try:
            created_file = self.repository.create(file_model)
            self.db.commit()
            return created_file
        except Exception as exc:
            self.db.rollback()
            self._delete_uploaded_file(object_key)
            raise FileDatabaseError("Could not save uploaded file metadata") from exc

    def _validate_pdf(self, file: UploadFile, content: bytes) -> None:
        filename = file.filename or ""
        if file.content_type != "application/pdf":
            raise InvalidFileError("Only PDF files are accepted")

        if not filename.lower().endswith(".pdf"):
            raise InvalidFileError("Only PDF files are accepted")

    def _delete_uploaded_file(self, object_key: str) -> None:
        try:
            self.storage.delete_file(object_key)
        except StorageError:
            pass
