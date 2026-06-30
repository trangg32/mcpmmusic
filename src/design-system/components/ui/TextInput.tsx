"use client";

import { useId, type InputHTMLAttributes } from "react";
import { cn } from "@/design-system/utils/cn";

export interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "id"> {
  label: string;
  required?: boolean;
  className?: string;
}

export function TextInput({
  label,
  required = false,
  className,
  ...props
}: TextInputProps) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="flex items-start gap-1">
        <span className="text-[13px] font-medium leading-4 text-text-secondary">
          {label}
        </span>
        {required ? (
          <span className="text-[13px] font-medium leading-4 text-text-danger">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        className="h-11 w-full rounded border border-border-default bg-background-card px-3 text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-secondary focus:border-text-info focus:ring-1 focus:ring-text-info"
        {...props}
      />
    </div>
  );
}
