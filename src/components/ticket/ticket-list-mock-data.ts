import type { TicketListItem } from "./types";

/** Mock data — 5 rows from Figma Ticket List (node 27004:73646) */
const MOCK_TICKETS: TicketListItem[] = [
  {
    id: "ticket-42",
    code: "TK-2026-0042",
    requestTypeLabel: "Tạo HĐ tài sản",
    assetTitle: "Diamonds + And Pearls",
    assetCode: "TS-77201",
    partner: "Sonbros VN",
    processingStep: "2/7 · Admin tạo hợp đồng",
    assignee: null,
    status: "NEW",
    creator: "Nguyễn Văn A",
  },
  {
    id: "ticket-41",
    code: "TK-2026-0041",
    requestTypeLabel: "Tạo HĐ tài sản",
    assetTitle: "Midnight City (Remix)",
    assetCode: "TS-88421",
    partner: "Alpha Records",
    processingStep: "6/7 · AR hoàn tất",
    assignee: "Phương Trang",
    status: "IN_PROGRESS",
    creator: "Lê Thị B",
  },
  {
    id: "ticket-38",
    code: "TK-2026-0038",
    requestTypeLabel: "Tạo HĐ tài sản",
    assetTitle: "Summer Breeze EP",
    assetCode: "TS-66102",
    partner: "Beta Music Co",
    processingStep: "6/7 · Upload scan",
    assignee: "Lê Phương",
    status: "SLA",
    creator: "Phạm Văn C",
  },
  {
    id: "ticket-35",
    code: "TK-2026-0035",
    requestTypeLabel: "Tạo HĐ tài sản",
    assetTitle: "Lost in Tokyo",
    assetCode: "TS-55990",
    partner: "Gamma Ent.",
    processingStep: "3/7 · AR confirm",
    assignee: "Hoàng An",
    status: "IN_PROGRESS",
    creator: "Trần Thị D",
  },
  {
    id: "ticket-30",
    code: "TK-2026-0030",
    requestTypeLabel: "Tạo HĐ tài sản",
    assetTitle: "Echoes of Dawn",
    assetCode: "TS-44120",
    partner: "Delta Studio",
    processingStep: "7/7 · Hoàn tất",
    assignee: "Phạm Lan",
    status: "COMPLETED",
    creator: "Hoàng Văn E",
  },
];

export function getMockTicketList(): TicketListItem[] {
  return MOCK_TICKETS;
}

export const TICKET_LIST_FILTER_OPTIONS = {
  assignees: [
    { value: "Trần Hùng", label: "Trần Hùng" },
    { value: "Lê Phương", label: "Lê Phương" },
    { value: "Hoàng An", label: "Hoàng An" },
    { value: "Phạm Lan", label: "Phạm Lan" },
  ],
  creators: [
    { value: "Nguyễn Văn A", label: "Nguyễn Văn A" },
    { value: "Lê Thị B", label: "Lê Thị B" },
    { value: "Phạm Văn C", label: "Phạm Văn C" },
    { value: "Trần Thị D", label: "Trần Thị D" },
    { value: "Hoàng Văn E", label: "Hoàng Văn E" },
  ],
  statuses: [
    { value: "NEW", label: "Mới tạo" },
    { value: "IN_PROGRESS", label: "Đang xử lý" },
    { value: "SLA", label: "SLA" },
    { value: "COMPLETED", label: "Hoàn tất" },
  ],
} as const;
