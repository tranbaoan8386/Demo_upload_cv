export interface UploadResponse {
  id: string;
  filename: string;
  content_type: string;
  file_size: number;
  bucket_name: string;
  object_key: string;
  status: string;
  created_at: string;
}
