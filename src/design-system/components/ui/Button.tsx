import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/design-system/utils/cn";

export type ButtonVariant = "solid" | "subdued" | "ghost";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  solid: "bg-brand-sun-300 text-text-primary hover:bg-brand-sun-300/90",
  subdued: "bg-ghost-hover text-text-primary hover:bg-ghost-hover/80",
  ghost: "bg-transparent text-text-danger hover:bg-red-50",
};

export function Button({
  variant = "solid",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded px-4 py-2.5 text-[15px] font-medium leading-6 transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
