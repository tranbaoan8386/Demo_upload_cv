CREATE TABLE IF NOT EXISTS files (
    id UUID PRIMARY KEY,
    filename TEXT NOT NULL,
    object_key TEXT NOT NULL,
    bucket_name TEXT NOT NULL,
    file_size BIGINT NOT NULL CHECK (file_size >= 0),
    content_type TEXT NOT NULL CHECK (content_type = 'application/pdf'),
    status TEXT NOT NULL CHECK (status IN ('active', 'deleted')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at TIMESTAMPTZ NULL,

    CONSTRAINT files_bucket_object_key_unique UNIQUE (bucket_name, object_key),
    CONSTRAINT files_soft_delete_consistency CHECK (
        (status = 'active' AND deleted_at IS NULL)
        OR
        (status = 'deleted' AND deleted_at IS NOT NULL)
    )
);
