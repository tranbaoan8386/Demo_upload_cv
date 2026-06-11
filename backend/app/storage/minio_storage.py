from io import BytesIO

from minio import Minio

from app.config import settings


class StorageError(Exception):
    pass


class MinioStorage:
    def __init__(self):
        self.bucket_name = settings.minio_bucket_name
        self.client = Minio(
            settings.minio_endpoint,
            access_key=settings.minio_access_key,
            secret_key=settings.minio_secret_key,
            secure=settings.minio_secure,
        )

    def upload_pdf(self, object_key: str, content: bytes) -> None:
        try:
            if not self.client.bucket_exists(self.bucket_name):
                self.client.make_bucket(self.bucket_name)

            self.client.put_object(
                self.bucket_name,
                object_key,
                BytesIO(content),
                length=len(content),
                content_type="application/pdf",
            )
        except Exception as exc:
            raise StorageError("Failed to upload file to storage") from exc

    def delete_file(self, object_key: str) -> None:
        try:
            self.client.remove_object(self.bucket_name, object_key)
        except Exception as exc:
            raise StorageError("Failed to delete file from storage") from exc
