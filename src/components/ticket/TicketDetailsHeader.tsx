import Link from "next/link";
import { Button } from "@/design-system/components/ui/Button";
import { TicketStatusBadge } from "@/design-system/components/ui/TicketStatusBadge";
import type { TicketStatus } from "@/design-system/constants/ticket";

export interface TicketDetailsHeaderProps {
  code: string;
  status: TicketStatus;
  onSendBack?: () => void;
  onConfirm?: () => void;
  /** Ticket hoàn tất — ẩn Send back / Xác nhận (Figma node 27119:33454) */
  readOnly?: boolean;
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

export function TicketDetailsHeader({
  code,
  status,
  onSendBack,
  onConfirm,
  readOnly = false,
}: TicketDetailsHeaderProps) {
  return (
    <header className="flex flex-col gap-1.5">
      <Link
        href="/tickets"
        className="inline-flex items-center gap-1.5 p-0.5 text-[13px] font-medium leading-4 text-text-secondary transition-colors hover:text-text-primary"
      >
        <ArrowLeftIcon />
        Danh sách ticket
      </Link>
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-6">
          <h1 className="font-display text-2xl font-semibold leading-[30px] text-text-primary">
            {code}
          </h1>
          <TicketStatusBadge status={status} />
        </div>
        {!readOnly ? (
        <div className="flex shrink-0 items-center gap-3">
          {onSendBack ? (
            <Button variant="subdued" onClick={onSendBack}>
              Send back
            </Button>
          ) : null}
          {onConfirm ? (
            <Button onClick={onConfirm}>Xác nhận</Button>
          ) : null}
        </div>
        ) : null}
      </div>
    </header>
  );
}
