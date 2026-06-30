import Link from "next/link";
import { cn } from "@/design-system/utils/cn";

export interface PageHeaderProps {
  backHref?: string;
  backLabel?: string;
  title: string;
  className?: string;
  action?: React.ReactNode;
}

function ArrowLeftIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d="M11 4L6 9l5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PageHeader({
  backHref,
  backLabel,
  title,
  className,
  action,
}: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-1.5", className)}>
      {backHref && backLabel ? (
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 p-0.5 text-[15px] font-medium leading-6 text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeftIcon />
          {backLabel}
        </Link>
      ) : null}
      <div className="flex items-start justify-between gap-4">
        <h1 className="font-display text-2xl font-semibold leading-[30px] text-text-primary">
          {title}
        </h1>
        {action}
      </div>
    </header>
  );
}
