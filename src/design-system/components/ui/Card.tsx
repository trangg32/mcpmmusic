import type { ReactNode } from "react";
import { cn } from "@/design-system/utils/cn";

export interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
}

export function Card({ children, className, title }: CardProps) {
  return (
    <section
      className={cn(
        "flex flex-col gap-4 rounded-xl bg-background-card p-5",
        className,
      )}
    >
      {title ? (
        <h2 className="font-display text-xl font-semibold leading-7 text-text-heading">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
