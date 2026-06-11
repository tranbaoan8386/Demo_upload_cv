import os


def require_env(name: str) -> str:
    value = os.getenv(name)
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


class Settings:
    database_url: str = require_env("DATABASE_URL")
    minio_endpoint: str = require_env("MINIO_ENDPOINT")
    minio_access_key: str = require_env("MINIO_ACCESS_KEY")
    minio_secret_key: str = require_env("MINIO_SECRET_KEY")
    minio_bucket_name: str = require_env("MINIO_BUCKET_NAME")
    minio_secure: bool = os.getenv("MINIO_SECURE", "false").lower() == "true"


settings = Settings()
