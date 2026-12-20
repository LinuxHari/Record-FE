"use client";

import { useDropzone } from "react-dropzone";
import { FileText, FileUp, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useAssetLibrary, type LibraryAsset } from "./AssetLibraryProvider";
import {
  DOCX_CONTENT_TYPE,
  MAX_FILE_SIZE,
  PDF_CONTENT_TYPE,
} from "./UploadForm";

const formatFileSize = (size: number) => {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

function getRejectionMessage(code: string) {
  if (code === "file-too-large") return "The selected file exceeds 500 MB.";
  if (code === "too-many-files") return "Select one replacement file.";
  return "Choose a file with the same format as this asset.";
}

export default function AssetRow({ asset }: { asset: LibraryAsset }) {
  const { deleteAsset, replaceAsset } = useAssetLibrary();
  const contentType =
    asset.type === "PDF" ? PDF_CONTENT_TYPE : DOCX_CONTENT_TYPE;
  const extension = asset.type === "PDF" ? ".pdf" : ".docx";
  const inputId = `replace-${asset.id}`;
  const errorId = `replace-error-${asset.id}`;
  const { fileRejections, getInputProps, open } = useDropzone({
    accept: { [contentType]: [extension] },
    maxFiles: 1,
    maxSize: MAX_FILE_SIZE,
    multiple: false,
    noClick: true,
    noKeyboard: true,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles[0]) replaceAsset(asset.id, acceptedFiles[0]);
    },
  });

  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-4 lg:flex-nowrap sm:px-6">
      <FileText
        aria-hidden="true"
        className="size-5 shrink-0 text-muted-foreground"
      />
      <div className="min-w-0 flex-1">
        <p className="break-words text-sm font-medium">{asset.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {asset.type} · {formatFileSize(asset.size)}
          <span aria-hidden="true"> · </span>
          <span
            role={asset.status === "Reprocessing" ? "status" : undefined}
            aria-live={asset.status === "Reprocessing" ? "polite" : undefined}
            className={
              asset.status === "Reprocessing"
                ? "text-primary"
                : "text-muted-foreground"
            }
          >
            {asset.status === "Reprocessing" ? "Reprocessing…" : "Ready"}
          </span>
        </p>
        {fileRejections.length > 0 && (
          <p
            id={errorId}
            role="alert"
            className="mt-1 text-xs text-destructive"
          >
            {fileRejections
              .flatMap((rejection) =>
                rejection.errors.map((error) =>
                  getRejectionMessage(error.code),
                ),
              )
              .join(" ")}
          </p>
        )}
      </div>
      <time
        className="hidden shrink-0 text-xs text-muted-foreground lg:block"
        dateTime={asset.addedAt}
      >
        {new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        }).format(new Date(asset.addedAt))}
      </time>
      <div className="ml-auto flex shrink-0 items-center gap-1">
        <input
          {...getInputProps({
            id: inputId,
            "aria-label": `Choose a replacement ${asset.type} file for ${asset.name}`,
            "aria-describedby": fileRejections.length ? errorId : undefined,
          })}
        />
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={`Update ${asset.name} with a new file`}
          onClick={open}
          className="active:not-aria-[haspopup]:translate-y-0"
        >
          <FileUp aria-hidden="true" />
          <span>Update</span>
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          aria-label={`Delete ${asset.name}`}
          onClick={() => deleteAsset(asset.id)}
          className="text-destructive hover:bg-destructive/10 hover:text-destructive active:not-aria-[haspopup]:translate-y-0"
        >
          <Trash2 aria-hidden="true" />
          <span className="hidden sm:inline">Delete</span>
        </Button>
      </div>
    </li>
  );
}
