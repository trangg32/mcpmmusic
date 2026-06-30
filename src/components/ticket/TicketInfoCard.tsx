import { Card } from "@/design-system/components/ui/Card";
import { getTicketPriorityLabel } from "@/design-system/constants/ticket";
import type { TicketDetail } from "@/components/ticket/types";

export interface TicketInfoCardProps {
  ticket: Pick<
    TicketDetail,
    "requestTypeLabel" | "priority" | "createdAt"
  >;
}

export function TicketInfoCard({ ticket }: TicketInfoCardProps) {
  const priorityLabel = getTicketPriorityLabel(ticket.priority);

  return (
    <Card title="Thông tin ticket">
      <p className="text-sm leading-normal text-[#474d54]">
        Loại: {ticket.requestTypeLabel}
      </p>
      <p className="text-sm leading-normal text-[#474d54]">
        Priority: {priorityLabel}
      </p>
      <p className="text-sm leading-normal text-[#474d54]">
        Ngày tạo: {ticket.createdAt}
      </p>
    </Card>
  );
}
