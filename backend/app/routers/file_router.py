from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.file_schema import FileResponse
from app.services.file_service import (
    FileDatabaseError,
    FileService,
    FileStorageError,
    InvalidFileError,
)

router = APIRouter(prefix="/files", tags=["files"])


@router.post("", response_model=FileResponse, status_code=status.HTTP_201_CREATED)
async def upload_file(file: UploadFile = File(...), db: Session = Depends(get_db)):
    service = FileService(db)

    try:
        uploaded_file = await service.upload_file(file)
        return FileResponse(
            id=uploaded_file.id,
            filename=uploaded_file.filename,
            content_type=uploaded_file.content_type,
            file_size=uploaded_file.file_size,
            bucket_name=uploaded_file.bucket_name,
            object_key=uploaded_file.object_key,
            status=uploaded_file.status,
            created_at=uploaded_file.created_at,
        )
    except InvalidFileError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(exc)) from exc
    except FileStorageError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not store uploaded file",
        ) from exc
    except FileDatabaseError as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Could not save uploaded file metadata",
        ) from exc
