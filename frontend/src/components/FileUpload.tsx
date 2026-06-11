import { ChangeEvent, FormEvent, useState } from "react";

import { uploadPdf } from "../services/uploadService";
import type { UploadResponse } from "../types/upload";

type UploadStatus = "idle" | "ready" | "uploading" | "success" | "error";

function formatBytes(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isPdf(file: File): boolean {
  return file.type === "application/pdf" && file.name.toLowerCase().endsWith(".pdf");
}

export function FileUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [message, setMessage] = useState<string>("");
  const [uploadedFile, setUploadedFile] = useState<UploadResponse | null>(null);

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setUploadedFile(null);

    if (!file) {
      setSelectedFile(null);
      setStatus("idle");
      setMessage("");
      return;
    }

    if (!isPdf(file)) {
      setSelectedFile(null);
      setStatus("error");
      setMessage("Only PDF files are accepted.");
      event.target.value = "";
      return;
    }

    setSelectedFile(file);
    setStatus("ready");
    setMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedFile) {
      setStatus("error");
      setMessage("Please choose a PDF file before uploading.");
      return;
    }

    setStatus("uploading");
    setMessage("Uploading file...");

    try {
      const result = await uploadPdf(selectedFile);
      setUploadedFile(result);
      setStatus("success");
      setMessage("Upload completed successfully.");
    } catch (error: unknown) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Upload failed. Please try again.");
    }
  };

  const isUploading = status === "uploading";

  return (
    <section className="w-full max-w-xl rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-800" htmlFor="cv-file">
            PDF file
          </label>
          <input
            id="cv-file"
            name="file"
            type="file"
            accept="application/pdf,.pdf"
            disabled={isUploading}
            onChange={handleFileChange}
            className="block w-full rounded-md border border-slate-300 bg-white text-sm text-slate-700 file:mr-4 file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>

        {selectedFile ? (
          <div className="rounded-md border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
            <p className="font-medium text-slate-900">{selectedFile.name}</p>
            <p>{formatBytes(selectedFile.size)}</p>
          </div>
        ) : null}

        <button
          type="submit"
          disabled={!selectedFile || isUploading}
          className="inline-flex min-h-10 w-full items-center justify-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          {isUploading ? "Uploading..." : "Upload PDF"}
        </button>

        {message ? (
          <p
            className={
              status === "error"
                ? "text-sm font-medium text-red-700"
                : "text-sm font-medium text-emerald-700"
            }
            role="status"
          >
            {message}
          </p>
        ) : null}
      </form>

      {uploadedFile ? (
        <dl className="mt-6 grid gap-3 border-t border-slate-200 pt-5 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Filename</dt>
            <dd className="max-w-64 truncate font-medium text-slate-900">{uploadedFile.filename}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Status</dt>
            <dd className="font-medium text-slate-900">{uploadedFile.status}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Size</dt>
            <dd className="font-medium text-slate-900">{formatBytes(uploadedFile.file_size)}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-slate-500">Created</dt>
            <dd className="font-medium text-slate-900">
              {new Date(uploadedFile.created_at).toLocaleString()}
            </dd>
          </div>
        </dl>
      ) : null}
    </section>
  );
}
