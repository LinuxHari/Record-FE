"use client";

import { useRouter } from "next/navigation";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { UploadForm } from "./UploadForm";
import { MAX_FILE_SIZE } from "../constants";
import { fileSizeFormatter } from "../utils";

export default function UploadModal() {
  const router = useRouter();

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) router.back();
      }}
    >
      <DialogContent className="max-h-screen overflow-y-auto p-6 sm:p-8">
        <div className="space-y-1 pr-8">
          <DialogTitle>Upload documents</DialogTitle>
          <DialogDescription>
            Add PDF or DOCX files to your workspace. Each file can be up to {fileSizeFormatter(MAX_FILE_SIZE)}.
          </DialogDescription>
        </div>
        <UploadForm onComplete={() => router.back()} />
      </DialogContent>
    </Dialog>
  );
}
