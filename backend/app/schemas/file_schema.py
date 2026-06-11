from datetime import datetime
from uuid import UUID

from pydantic import BaseModel


class FileResponse(BaseModel):
    id: UUID
    filename: str
    content_type: str
    file_size: int
    bucket_name: str
    object_key: str
    status: str
    created_at: datetime
