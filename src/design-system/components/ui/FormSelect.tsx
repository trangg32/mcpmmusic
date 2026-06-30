"use client";

import { useId } from "react";
import { cn } from "@/design-system/utils/cn";

export interface FormSelectOption<T extends string> {
  value: T;
  label: string;
}

export interface FormSelectProps<T extends string> {
  label: string;
  required?: boolean;
  value: T;
  onChange: (value: T) => void;
  options: readonly FormSelectOption<T>[];
  className?: string;
}

function ChevronDownIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 10l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FormSelect<T extends string>({
  label,
  required = false,
  value,
  onChange,
  options,
  className,
}: FormSelectProps<T>) {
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
      <div className="relative flex h-11 items-center">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value as T)}
          className="h-full w-full appearance-none rounded border border-border-default bg-background-card py-2.5 pl-3 pr-10 text-[15px] leading-6 text-text-primary outline-none focus:border-text-info focus:ring-1 focus:ring-text-info"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 text-text-secondary">
          <ChevronDownIcon />
        </span>
      </div>
    </div>
  );
}
