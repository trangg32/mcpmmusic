"use client";

import { useId } from "react";
import { cn } from "@/design-system/utils/cn";
import type { TicketPriority } from "@/design-system/constants/ticket";
import { TICKET_PRIORITY_OPTIONS } from "@/design-system/constants/ticket";

export interface SelectProps {
  label: string;
  value: TicketPriority | "";
  onChange: (value: TicketPriority | "") => void;
  options?: readonly { value: TicketPriority; label: string }[];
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

function ClearIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M9 9l6 6M15 9l-6 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Select({
  label,
  value,
  onChange,
  options = TICKET_PRIORITY_OPTIONS,
  className,
}: SelectProps) {
  const id = useId();

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[13px] font-medium leading-4 text-text-heading">
        {label}
      </label>
      <div className="relative flex h-11 items-center">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value as TicketPriority | "")}
          className="h-full w-full appearance-none rounded border border-border-default bg-background-card py-2.5 pl-3 pr-16 text-[15px] leading-6 text-text-primary outline-none focus:border-text-info focus:ring-1 focus:ring-text-info"
        >
          <option value="" disabled>
            Chọn ưu tiên
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {value ? (
          <button
            type="button"
            aria-label="Xóa lựa chọn"
            onClick={() => onChange("")}
            className="absolute right-10 flex size-6 items-center justify-center text-text-secondary hover:text-text-primary"
          >
            <ClearIcon />
          </button>
        ) : null}
        <span className="pointer-events-none absolute right-3 text-text-secondary">
          <ChevronDownIcon />
        </span>
      </div>
    </div>
  );
}
