import type { UploadResponse } from "../types/upload";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

function getApiBaseUrl(): string {
  if (typeof API_BASE_URL !== "string" || API_BASE_URL.trim() === "") {
    throw new Error("Missing VITE_API_BASE_URL");
  }

  return API_BASE_URL.replace(/\/$/, "");
}

function getErrorMessage(value: unknown): string {
  if (
    typeof value === "object" &&
    value !== null &&
    "detail" in value &&
    typeof value.detail === "string"
  ) {
    return value.detail;
  }

  return "Upload failed. Please try again.";
}

export async function uploadPdf(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${getApiBaseUrl()}/files`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let responseBody: unknown = null;

    try {
      responseBody = await response.json();
    } catch {
      responseBody = null;
    }

    throw new Error(getErrorMessage(responseBody));
  }

  return response.json() as Promise<UploadResponse>;
}
