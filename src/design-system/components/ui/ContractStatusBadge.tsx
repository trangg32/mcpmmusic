import type { ContractStatus } from "@/design-system/constants/contract";
import { getContractStatusLabel } from "@/design-system/constants/contract";
import { cn } from "@/design-system/utils/cn";

const statusStyles: Record<ContractStatus, string> = {
  UNSIGNED: "bg-status-progress-bg text-status-progress-text",
  SIGNED: "bg-status-progress-bg text-status-progress-text",
};

export interface ContractStatusBadgeProps {
  status: ContractStatus;
  className?: string;
}

export function ContractStatusBadge({
  status,
  className,
}: ContractStatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full px-2.5 py-1 text-[13px] font-medium leading-normal",
        statusStyles[status],
        className,
      )}
    >
      {getContractStatusLabel(status)}
    </span>
  );
}
