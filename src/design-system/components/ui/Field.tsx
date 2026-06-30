import type { ReactNode } from "react";
import { cn } from "@/design-system/utils/cn";

export interface FieldLabelProps {
  children: ReactNode;
  className?: string;
}

export function FieldLabel({ children, className }: FieldLabelProps) {
  return (
    <span
      className={cn(
        "text-[13px] font-medium leading-4 text-text-heading",
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface FieldValueProps {
  children: ReactNode;
  className?: string;
  muted?: boolean;
}

export function FieldValue({
  children,
  className,
  muted = false,
}: FieldValueProps) {
  return (
    <span
      className={cn(
        "text-[15px] leading-6",
        muted ? "text-text-label-muted" : "text-text-heading",
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface FieldGroupProps {
  label: string;
  value: ReactNode;
  labelClassName?: string;
}

export function FieldGroup({ label, value, labelClassName }: FieldGroupProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-1">
      <FieldLabel className={cn("text-text-label", labelClassName)}>
        {label}
      </FieldLabel>
      <FieldValue>{value}</FieldValue>
    </div>
  );
}
