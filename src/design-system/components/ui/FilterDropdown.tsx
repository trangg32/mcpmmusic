"use client";

import { useId } from "react";
import { cn } from "@/design-system/utils/cn";

export interface FilterDropdownOption {
  value: string;
  label: string;
}

export interface FilterDropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly FilterDropdownOption[];
  placeholder?: string;
  className?: string;
  rounded?: "left" | "right" | "middle" | "single";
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

const roundedClasses: Record<NonNullable<FilterDropdownProps["rounded"]>, string> = {
  left: "rounded-l",
  right: "rounded-r",
  middle: "",
  single: "rounded",
};

export function FilterDropdown({
  label,
  value,
  onChange,
  options,
  placeholder,
  className,
  rounded = "single",
}: FilterDropdownProps) {
  const id = useId();

  return (
    <div
      className={cn(
        "relative flex items-center border border-border-default bg-background-card",
        roundedClasses[rounded],
        className,
      )}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "h-9 w-full appearance-none bg-transparent py-1.5 pl-3 pr-8 text-[15px] font-medium leading-6 text-text-primary outline-none",
          !value && placeholder ? "text-text-secondary" : "",
        )}
      >
        {placeholder ? (
          <option value="">{placeholder}</option>
        ) : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute right-2 text-text-secondary">
        <ChevronDownIcon />
      </span>
    </div>
  );
}
