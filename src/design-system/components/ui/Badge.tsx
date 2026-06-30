import type { ReactNode } from "react";
import { cn } from "@/design-system/utils/cn";

export interface BadgeProps {
  children: ReactNode;
  variant?: "info" | "index";
  className?: string;
}

export function Badge({ children, variant = "info", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 text-[15px] font-medium leading-6",
        variant === "info" && "bg-badge-info text-text-info",
        variant === "index" && "rounded-[10px] bg-brand-sun-light px-2 py-0.5 text-[13px] leading-4 text-text-heading",
        className,
      )}
    >
      {children}
    </span>
  );
}
