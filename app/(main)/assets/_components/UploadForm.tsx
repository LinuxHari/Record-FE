"use client";

import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useDropzone } from "react-dropzone";
import { FileText, Upload, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldError } from "@/components/ui/field";
import { cn } from "cn";
import { useAssetLibrary } from "./AssetLibraryProvider";
import {
  DOCX_CONTENT_TYPE,
  MAX_FILE_SIZE,
  PDF_CONTENT_TYPE,
} from "../constants";
import { fileSizeFormatter } from "../utils";

const uploadSchema = z.object({
  files: z.array(z.instanceof(File)).min(1, "Select at least one file."),
});

type UploadFormData = z.infer<typeof uploadSchema>;
type UploadFormProps = { onComplete: () => void };

export function UploadForm({ onComplete }: UploadFormProps) {
  const { addFiles } = useAssetLibrary();
  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      files: [],
    },
  });
  const selectedFiles = useWatch({
    control: form.control,
    name: "files",
    defaultValue: [],
  });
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
      form.setValue("files", [...form.getValues("files"), ...acceptedFiles], {
        shouldValidate: true,
      });
    },
  });

  const formattedMaxFileSize = fileSizeFormatter(MAX_FILE_SIZE);

  const rootProps = getRootProps({
    role: "button",
    "aria-label": "Choose or drop PDF and DOCX files",
    "aria-describedby": "upload-guidance upload-errors",
    className: cn(
      "flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-5 py-8 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      isDragReject
        ? "border-destructive bg-destructive/5"
        : isDragActive
          ? "border-primary bg-accent/50"
          : "border-border bg-muted/30 hover:bg-muted/60",
    ),
  });

  const inputProps = getInputProps({
    "aria-label": "Select PDF or DOCX files",
    "aria-describedby": "upload-guidance upload-errors",
  });

  const onSubmit = (data: UploadFormData) => {
    addFiles(data.files);
    form.reset();
    onComplete();
  };

  const removeFile = (fileToRemove: File) => {
    form.setValue(
      "files",
      form.getValues("files").filter((file) => file !== fileToRemove),
      { shouldValidate: true },
    );
  };

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="space-y-5"
      noValidate
    >
      <Controller
        name="files"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <div
              {...rootProps}
              aria-invalid={fieldState.invalid}
              onBlur={field.onBlur}
            >
              <input {...inputProps} />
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
                PDF or DOCX · {formattedMaxFileSize} maximum per file
              </span>
            </div>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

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
                  ? `File exceeds the ${formattedMaxFileSize} limit.`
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
                  {fileSizeFormatter(file.size)}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Remove ${file.name}`}
                  onClick={() => removeFile(file)}
                >
                  <Trash2
                    className="size-4 text-destructive"
                    aria-hidden="true"
                  />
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
