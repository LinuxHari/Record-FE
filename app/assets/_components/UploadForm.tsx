"use client";

import { useState, type FormEvent } from "react";
import { useDropzone } from "react-dropzone";
import { FileText, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAssetLibrary } from "./AssetLibraryProvider";

export const PDF_CONTENT_TYPE = "application/pdf";
export const DOCX_CONTENT_TYPE =
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
export const MAX_FILE_SIZE = 500 * 1024 * 1024;

const formatFileSize = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

export function UploadForm({ onComplete }: { onComplete: () => void }) {
  const { addFiles } = useAssetLibrary();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const {
    fileRejections,
    getInputProps,
    getRootProps,
    isDragActive,
    isDragReject,
  } = useDropzone({
    accept: {
      [PDF_CONTENT_TYPE]: [".pdf"],
      [DOCX_CONTENT_TYPE]: [".docx"],
    },
    maxSize: MAX_FILE_SIZE,
    multiple: true,
    onDrop: (acceptedFiles) => {
      setSelectedFiles((current) => [...current, ...acceptedFiles]);
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (selectedFiles.length === 0) return;

    addFiles(selectedFiles);
    setSelectedFiles([]);
    onComplete();
  };

  const removeFile = (fileToRemove: File) => {
    setSelectedFiles((current) =>
      current.filter((file) => file !== fileToRemove),
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div
        {...getRootProps({
          role: "button",
          "aria-label": "Choose or drop PDF and DOCX files",
          "aria-describedby": "upload-guidance upload-errors",
          className: [
            "flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-5 py-8 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            isDragReject
              ? "border-destructive bg-destructive/5"
              : isDragActive
                ? "border-primary bg-accent/50"
                : "border-border bg-muted/30 hover:bg-muted/60",
          ].join(" "),
        })}
      >
        <input
          {...getInputProps({
            "aria-label": "Select PDF or DOCX files",
            "aria-describedby": "upload-guidance upload-errors",
          })}
        />
        <span className="mb-3 flex size-10 items-center justify-center rounded-full bg-background text-muted-foreground ring-1 ring-border">
          <Upload aria-hidden="true" className="size-5" />
        </span>
        <span className="text-sm font-medium">
          {isDragActive
            ? "Drop files to add them"
            : "Drag files here, or browse"}
        </span>
        <span
          id="upload-guidance"
          className="mt-1 text-xs text-muted-foreground"
        >
          PDF or DOCX · 500 MB maximum per file
        </span>
      </div>

      <div
        id="upload-errors"
        role="status"
        aria-live="polite"
        className="space-y-1 text-sm text-destructive"
      >
        {fileRejections.map(({ file, errors }) => (
          <p key={`${file.name}-${file.size}`}>
            {file.name}:{" "}
            {errors
              .map((error) =>
                error.code === "file-too-large"
                  ? "File exceeds the 500 MB limit."
                  : "Only PDF and DOCX files are allowed.",
              )
              .join(" ")}
          </p>
        ))}
      </div>

      {selectedFiles.length > 0 && (
        <section aria-label="Selected files" className="space-y-2">
          <h3 className="text-sm font-medium">
            Selected files ({selectedFiles.length})
          </h3>
          <ul className="divide-y rounded-lg border">
            {selectedFiles.map((file, index) => (
              <li
                key={`${file.name}-${file.size}-${index}`}
                className="flex items-center gap-3 px-3 py-3"
              >
                <FileText
                  aria-hidden="true"
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <span className="min-w-0 flex-1 truncate text-sm">
                  {file.name}
                </span>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeFile(file)}
                >
                  <X aria-hidden="true" />
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={selectedFiles.length === 0}
          className="button"
        >
          Add to library
        </Button>
      </div>
    </form>
  );
}
