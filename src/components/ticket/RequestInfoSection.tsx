"use client";

import { Badge } from "@/design-system/components/ui/Badge";
import { Card } from "@/design-system/components/ui/Card";
import { FieldLabel } from "@/design-system/components/ui/Field";
import { Select } from "@/design-system/components/ui/Select";
import {
  TICKET_REQUEST_TYPES,
  type TicketPriority,
} from "@/design-system/constants/ticket";

export interface RequestInfoSectionProps {
  priority: TicketPriority | "";
  onPriorityChange: (value: TicketPriority | "") => void;
}

export function RequestInfoSection({
  priority,
  onPriorityChange,
}: RequestInfoSectionProps) {
  return (
    <Card title="Thông tin yêu cầu">
      <div className="flex gap-8">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <FieldLabel>Loại yêu cầu</FieldLabel>
          <div className="flex h-11 items-center">
            <Badge variant="info">
              {TICKET_REQUEST_TYPES.CREATE_CONTRACT.label}
            </Badge>
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <Select
            label="Ưu tiên"
            value={priority}
            onChange={onPriorityChange}
          />
        </div>
      </div>
    </Card>
  );
}
