import type { TicketStatus } from "@/design-system/constants/ticket";
import { getTicketStatusLabel } from "@/design-system/constants/ticket";
import { cn } from "@/design-system/utils/cn";

const statusStyles: Record<TicketStatus, string> = {
  NEW: "bg-status-new-bg text-status-new-text",
  IN_PROGRESS: "bg-status-progress-bg text-status-progress-text",
  SLA: "bg-status-sla-bg text-status-sla-text",
  COMPLETED: "bg-status-success-bg text-status-success-text",
};

export interface TicketStatusBadgeProps {
  status: TicketStatus;
  className?: string;
}

export function TicketStatusBadge({ status, className }: TicketStatusBadgeProps) {
  const label = getTicketStatusLabel(status);

  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full px-2.5 text-[15px] font-medium leading-6",
        statusStyles[status],
        className,
      )}
    >
      {status === "SLA" ? `${label} ⚠` : label}
    </span>
  );
}
