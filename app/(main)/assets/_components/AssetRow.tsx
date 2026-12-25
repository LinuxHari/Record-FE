"use client";

import { useDropzone } from "react-dropzone";
import { useState } from "react";
import { FileText, FileUp, Trash2 } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { useAssetLibrary, type LibraryAsset } from "./AssetLibraryProvider";
import DeleteAssetConfirmationDialog from "./DeleteAssetConfirmationDialog";
import {
  DOCX_CONTENT_TYPE,
  MAX_FILE_SIZE,
  PDF_CONTENT_TYPE,
} from "../constants";
import { dateFormatter, fileSizeFormatter } from "../utils";

type AssetRowProps = { asset: LibraryAsset };

const AssetRow = ({ asset }: AssetRowProps) => {
  const { deleteAsset, replaceAsset } = useAssetLibrary();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const contentType =
    asset.type === "PDF" ? PDF_CONTENT_TYPE : DOCX_CONTENT_TYPE;
  const extension = asset.type === "PDF" ? ".pdf" : ".docx";
  const inputId = `replace-${asset.id}`;
  const errorId = `replace-error-${asset.id}`;
  const isAssetProcessing = asset.status === "Reprocessing";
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

  const inputProps = getInputProps({
    id: inputId,
    "aria-label": `Choose a replacement ${asset.type} file for ${asset.name}`,
    "aria-describedby": fileRejections.length ? errorId : undefined,
  });

  const getRejectionMessage = (code: string) => {
    if (code === "file-too-large") return "The selected file exceeds 500 MB.";
    if (code === "too-many-files") return "Select one replacement file.";
    return "Choose a file with the same format as this asset.";
  };

  const confirmDelete = () => {
    deleteAsset(asset.id);
    setDeleteDialogOpen(false);
  };

  return (
    <li className="flex flex-wrap items-center gap-3 px-4 py-4 lg:flex-nowrap sm:px-6">
      <FileText
        aria-hidden="true"
        className="size-5 shrink-0 text-muted-foreground"
      />
      <div className="min-w-0 flex-1">
        <p className="wrap-break-word text-sm font-medium">{asset.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">
          {asset.type} · {fileSizeFormatter(asset.size)}
          <span aria-hidden="true"> · </span>
          <span
            role={isAssetProcessing ? "status" : undefined}
            aria-live={isAssetProcessing ? "polite" : undefined}
            className={cn(
              "",
              isAssetProcessing ? "text-primary" : "text-muted-foreground",
            )}
          >
            {isAssetProcessing ? "Reprocessing…" : "Ready"}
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
        {dateFormatter(asset.addedAt)}
      </time>
      <div className="ml-auto flex shrink-0 items-center gap-3">
        <input {...inputProps} />
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label={`Update ${asset.name} with a new file`}
          onClick={open}
          disabled={isAssetProcessing}
        >
          <FileUp aria-hidden="true" />
          <span>Update</span>
        </Button>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          aria-label={`Delete ${asset.name}`}
          onClick={() => setDeleteDialogOpen(true)}
          disabled={isAssetProcessing}
        >
          <Trash2 aria-hidden="true" />
          <span className="hidden sm:inline">Delete</span>
        </Button>
      </div>
      <DeleteAssetConfirmationDialog
        open={deleteDialogOpen}
        assetName={asset.name}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={confirmDelete}
      />
    </li>
  );
};

export default AssetRow;
