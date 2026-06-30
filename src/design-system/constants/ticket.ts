/** Ticket domain constants — values from Figma / MVP scope */

export const TICKET_REQUEST_TYPES = {
  CREATE_CONTRACT: {
    value: "CREATE_CONTRACT",
    label: "Tạo hợp đồng",
  },
} as const;

export type TicketRequestType =
  (typeof TICKET_REQUEST_TYPES)[keyof typeof TICKET_REQUEST_TYPES]["value"];

/** Priority enum TBD in BA — options shown in Figma create screen */
export const TICKET_PRIORITY_OPTIONS = [
  { value: "HIGH", label: "Cao" },
  { value: "MEDIUM", label: "Trung bình" },
  { value: "LOW", label: "Thấp" },
] as const;

export type TicketPriority =
  (typeof TICKET_PRIORITY_OPTIONS)[number]["value"];

export function getTicketPriorityLabel(value: TicketPriority): string {
  const option = TICKET_PRIORITY_OPTIONS.find((o) => o.value === value);
  if (!option) {
    throw new Error(`Unknown ticket priority: ${value}`);
  }
  return option.label;
}

export const TICKET_EDIT_ASSET_TOOLTIP =
  "Click button này mở form chỉnh sửa thông tin tài sản như hiện tại trên CMS";

/** Ticket list status — values from Figma Ticket List screen */
export const TICKET_STATUS = {
  NEW: { value: "NEW", label: "Mới tạo" },
  IN_PROGRESS: { value: "IN_PROGRESS", label: "Đang xử lý" },
  SLA: { value: "SLA", label: "SLA" },
  COMPLETED: { value: "COMPLETED", label: "Hoàn tất" },
} as const;

export type TicketStatus =
  (typeof TICKET_STATUS)[keyof typeof TICKET_STATUS]["value"];

export function getTicketStatusLabel(value: TicketStatus): string {
  const entry = Object.values(TICKET_STATUS).find((s) => s.value === value);
  if (!entry) {
    throw new Error(`Unknown ticket status: ${value}`);
  }
  return entry.label;
}

/** Page size options shown in Figma Ticket List pagination */
export const TICKET_LIST_PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

export type TicketListPageSize =
  (typeof TICKET_LIST_PAGE_SIZE_OPTIONS)[number];
