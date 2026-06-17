"use client";

import { UploadIcon, XIcon } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import {
  ACCEPTED_CERTIFICATE_TYPES,
  MAX_CERTIFICATE_FILE_BYTES,
} from "@/lib/constants";
import { PcrOutlineButton } from "@/components/pcr/primitives/pcr-buttons";
import { cn } from "@/lib/utils";

type CertificateDropzoneProps = {
  file: File | null;
  onFileChange: (file: File | null) => void;
  error?: string | null;
  onError: (message: string | null) => void;
};

function isAcceptedFile(file: File): boolean {
  return ACCEPTED_CERTIFICATE_TYPES.includes(
    file.type as (typeof ACCEPTED_CERTIFICATE_TYPES)[number],
  );
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function CertificateDropzone({
  file,
  onFileChange,
  error,
  onError,
}: CertificateDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const validateAndSet = useCallback(
    (nextFile: File | null) => {
      if (!nextFile) {
        onFileChange(null);
        onError(null);
        return;
      }
      if (!isAcceptedFile(nextFile)) {
        onError("Supported formats: PDF, JPEG, PNG (Max 10MB)");
        return;
      }
      if (nextFile.size > MAX_CERTIFICATE_FILE_BYTES) {
        onError("File must be 10MB or smaller.");
        return;
      }
      onError(null);
      onFileChange(nextFile);
    },
    [onError, onFileChange],
  );

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files[0] ?? null;
    validateAndSet(droppedFile);
  };

  return (
    <div className="space-y-2">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragEnter={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 text-center transition-colors",
          isDragging
            ? "border-primary bg-primary/5"
            : "border-pcr-outline-variant bg-muted/50 hover:bg-muted",
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          className="hidden"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            validateAndSet(selected);
            event.target.value = "";
          }}
        />
        {file ? (
          <div className="flex w-full items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-left">
              <div className="flex size-12 items-center justify-center rounded-full border border-pcr-frame-border bg-white">
                <UploadIcon className="size-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">{file.name}</p>
                <p className="text-xs text-muted-foreground">
                  {formatFileSize(file.size)}
                </p>
              </div>
            </div>
            <button
              type="button"
              className="rounded p-1 text-muted-foreground hover:text-foreground"
              onClick={(event) => {
                event.stopPropagation();
                validateAndSet(null);
              }}
              aria-label="Remove file"
            >
              <XIcon className="size-4" />
            </button>
          </div>
        ) : (
          <>
            <div className="mb-4 flex size-16 items-center justify-center rounded-full border border-pcr-frame-border bg-white shadow-sm">
              <UploadIcon className="size-8 text-muted-foreground" />
            </div>
            <h3 className="font-heading text-lg font-medium text-foreground">
              Drag and drop your certificate here
            </h3>
            <p className="mt-2 mb-4 text-sm text-muted-foreground">
              Supported formats: PDF, JPEG, PNG (Max 10MB)
            </p>
            <PcrOutlineButton
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                inputRef.current?.click();
              }}
            >
              Browse Files
            </PcrOutlineButton>
          </>
        )}
      </div>
      {error ? <p className="text-sm text-pcr-error">{error}</p> : null}
    </div>
  );
}
