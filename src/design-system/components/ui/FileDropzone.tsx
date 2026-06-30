"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/design-system/utils/cn";

export interface FileDropzoneProps {
  label: string;
  required?: boolean;
  accept: string;
  maxBytes: number;
  value: File | null;
  onChange: (file: File | null) => void;
  className?: string;
}

function isAcceptedFile(file: File, accept: string): boolean {
  const extensions = accept
    .split(",")
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);

  const fileName = file.name.toLowerCase();
  return extensions.some((extension) => fileName.endsWith(extension));
}

export function FileDropzone({
  label,
  required = false,
  accept,
  maxBytes,
  value,
  onChange,
  className,
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = (file: File | null) => {
    if (!file) {
      onChange(null);
      setError(null);
      return;
    }

    if (!isAcceptedFile(file, accept)) {
      setError("Định dạng file không hợp lệ.");
      onChange(null);
      return;
    }

    if (file.size > maxBytes) {
      setError("Kích thước file vượt quá giới hạn cho phép.");
      onChange(null);
      return;
    }

    setError(null);
    onChange(file);
  };

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={inputId} className="flex items-start gap-1">
        <span className="text-[13px] font-medium leading-4 text-text-secondary">
          {label}
        </span>
        {required ? (
          <span className="text-[13px] font-medium leading-4 text-text-danger">
            *
          </span>
        ) : null}
      </label>
      <div
        className={cn(
          "flex h-[132px] cursor-pointer flex-col items-center justify-center gap-3 rounded border border-dashed border-[#b0b0b0] bg-[#f6f6f6] px-4 text-center",
          error ? "border-text-danger" : null,
        )}
        onDragOver={(event) => {
          event.preventDefault();
        }}
        onDrop={(event) => {
          event.preventDefault();
          handleFile(event.dataTransfer.files[0] ?? null);
        }}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            inputRef.current?.click();
          }
        }}
        role="button"
        tabIndex={0}
      >
        {value ? (
          <p className="text-[13px] font-medium leading-4 text-text-primary">
            {value.name}
          </p>
        ) : (
          <>
            <p className="text-[13px] font-medium leading-4 text-text-primary">
              Kéo thả hoặc chọn ảnh.
            </p>
            <p className="max-w-[231px] text-[13px] leading-4 text-text-secondary">
              Nhận định dạng .jpg, .jpeg, .png với kích thước tối đa 5MB.
            </p>
          </>
        )}
      </div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(event) => handleFile(event.target.files?.[0] ?? null)}
      />
      {error ? (
        <p className="text-[13px] leading-4 text-text-danger">{error}</p>
      ) : null}
    </div>
  );
}
