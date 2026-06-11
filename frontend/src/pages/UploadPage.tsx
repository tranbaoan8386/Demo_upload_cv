import { FileUpload } from "../components/FileUpload";

export function UploadPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-950">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <header className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
            Upload CV Demo V1
          </p>
          <h1 className="text-3xl font-semibold text-slate-950">Upload PDF</h1>
        </header>

        <FileUpload />
      </div>
    </main>
  );
}
