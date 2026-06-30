"use client";

import { useId } from "react";
import { cn } from "@/design-system/utils/cn";

export interface SearchInputProps {
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onFocus?: () => void;
  className?: string;
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 16l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchInput({
  placeholder,
  value,
  onChange,
  onFocus,
  className,
}: SearchInputProps) {
  const id = useId();

  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded border border-border-default bg-background-card px-3 py-2.5",
        className,
      )}
      onClick={onFocus}
    >
      <span className="shrink-0 text-text-secondary">
        <SearchIcon />
      </span>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-secondary"
      />
    </div>
  );
}
