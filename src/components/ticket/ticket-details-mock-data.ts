import { MOCK_ASSET_CATALOG } from "@/components/ticket/mock-data";
import { TICKET_LIST_FILTER_OPTIONS } from "@/components/ticket/ticket-list-mock-data";
import {
  PROCESSING_STEP_IDS,
  type ProcessingStepId,
} from "@/components/ticket/ticket-workflow";
import type {
  ProcessingStep,
  SelectedAsset,
  TicketComment,
  TicketDetail,
  TicketLinkedContract,
} from "@/components/ticket/types";
import type { TicketPriority } from "@/design-system/constants/ticket";

const PROCESSING_STEP_DEFS: { id: ProcessingStepId; label: string }[] = [
  { id: PROCESSING_STEP_IDS.AR_SUBMIT, label: "AR submit" },
  { id: PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT, label: "Admin tạo hợp đồng" },
  { id: PROCESSING_STEP_IDS.AR_CONFIRM, label: "AR xác nhận" },
  { id: PROCESSING_STEP_IDS.COOPERATOR_STAMP, label: "Cooperator đóng dấu" },
  { id: PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN, label: "Admin upload bản scan" },
  { id: PROCESSING_STEP_IDS.AR_FINAL_CONFIRM, label: "AR hoàn tất" },
];

type StepCompletion = { actor: string; timestamp: string };

function buildProcessingSteps(
  currentStepId: ProcessingStepId,
  completions: Partial<Record<ProcessingStepId, StepCompletion>>,
): ProcessingStep[] {
  const currentIndex = PROCESSING_STEP_DEFS.findIndex(
    (step) => step.id === currentStepId,
  );
  if (currentIndex === -1) {
    throw new Error(`Unknown processing step: ${currentStepId}`);
  }

  return PROCESSING_STEP_DEFS.map((step, index) => {
    const completion = completions[step.id];

    if (index < currentIndex) {
      if (!completion) {
        throw new Error(
          `Missing completion data for step "${step.id}" before current step "${currentStepId}"`,
        );
      }
      return {
        id: step.id,
        label: step.label,
        status: "completed" as const,
        actor: completion.actor,
        timestamp: completion.timestamp,
      };
    }

    if (index === currentIndex) {
      const isFullyCompleted = currentIndex === PROCESSING_STEP_DEFS.length - 1;
      if (isFullyCompleted && completion) {
        return {
          id: step.id,
          label: step.label,
          status: "completed" as const,
          actor: completion.actor,
          timestamp: completion.timestamp,
        };
      }
      return {
        id: step.id,
        label: step.label,
        status: "current" as const,
        ...(completion
          ? { actor: completion.actor, timestamp: completion.timestamp }
          : {}),
      };
    }

    return {
      id: step.id,
      label: step.label,
      status: "pending" as const,
    };
  });
}

function buildCompletedProcessingSteps(
  completions: Record<ProcessingStepId, StepCompletion>,
): ProcessingStep[] {
  return buildProcessingSteps(
    PROCESSING_STEP_IDS.AR_FINAL_CONFIRM,
    completions,
  );
}

function assetFromCatalog(
  catalogIndex: number,
  overrides: Partial<SelectedAsset>,
): SelectedAsset {
  return {
    ...MOCK_ASSET_CATALOG[catalogIndex],
    index: 1,
    ...overrides,
  };
}

const UNASSIGNED_ASSIGNEE_OPTION = {
  value: "",
  label: "Chưa gán",
} as const;

const EXTENDED_ASSIGNEE_OPTIONS = [
  UNASSIGNED_ASSIGNEE_OPTION,
  ...TICKET_LIST_FILTER_OPTIONS.assignees,
  { value: "Phương Trang", label: "Phương Trang" },
  { value: "Lê Phương", label: "Lê Phương" },
] as const;

/** TK-2026-0042 — Mới tạo, bước Admin tạo hợp đồng (Figma Ticket List row 1) */
const TICKET_42_COMMENTS: TicketComment[] = [
  {
    id: "comment-42-1",
    authorInitials: "AR",
    authorName: "Nguyễn Văn A",
    timestamp: "30/06/2026 08:30",
    content:
      "Tạo ticket tạo HĐ cho tài sản Diamonds + And Pearls, nhờ Admin xử lý.",
    attachments: [{ type: "image" }],
  },
];

/** TK-2026-0035 — Đang xử lý, bước AR xác nhận (Figma Ticket List row 4) */
const TICKET_35_COMMENTS: TicketComment[] = [
  {
    id: "comment-35-1",
    authorInitials: "AR",
    authorName: "Trần Thị D",
    timestamp: "28/06/2026 09:00",
    content: "Đã gửi yêu cầu tạo HĐ cho Lost in Tokyo.",
    attachments: [{ type: "image" }],
    replies: [
      {
        id: "comment-35-1-reply-1",
        authorInitials: "AD",
        authorName: "Hoàng An Admin",
        timestamp: "28/06/2026 10:15",
        content: "Đã soạn HĐ nháp, gửi AR review.",
        attachments: [{ type: "file", fileName: "hop-dong-lost-in-tokyo-draft.pdf" }],
      },
    ],
  },
  {
    id: "comment-35-2",
    authorInitials: "AR",
    authorName: "Trần Thị D",
    timestamp: "28/06/2026 14:00",
    content: "Cần xác nhận điều khoản phụ lục YouTube trước khi ký.",
  },
];

/** TK-2026-0038 — SLA, bước Upload scan (Figma Ticket List row 3) */
const TICKET_38_COMMENTS: TicketComment[] = [
  {
    id: "comment-38-1",
    authorInitials: "AR",
    authorName: "Phạm Văn C",
    timestamp: "25/06/2026 09:30",
    content: "Yêu cầu tạo HĐ phân phối Summer Breeze EP.",
    attachments: [{ type: "image" }],
  },
  {
    id: "comment-38-2",
    authorInitials: "AD",
    authorName: "Lê Phương Admin",
    timestamp: "26/06/2026 16:45",
    content:
      "HĐ đã được đóng dấu. Cần upload bản scan gấp — ticket đang vượt SLA.",
    attachments: [{ type: "file", fileName: "summer-breeze-hd-signed.pdf" }],
  },
];

/** TK-2026-0041 — Đang xử lý, bước AR hoàn tất */
const TICKET_41_COMMENTS: TicketComment[] = [
  {
    id: "comment-41-1",
    authorInitials: "AR",
    authorName: "Nguyễn Minh AR",
    timestamp: "27/06/2026 10:20",
    content: "Đã gửi yêu cầu tạo HĐ, nhờ Admin xử lý.",
    attachments: [{ type: "image" }],
    replies: [
      {
        id: "comment-41-1-reply-1",
        authorInitials: "AD",
        authorName: "Trần Hùng Admin",
        timestamp: "27/06/2026 11:05",
        content: "Đã nhận, đang soạn HĐ.",
        attachments: [{ type: "file", fileName: "hop-dong-draft.pdf" }],
      },
    ],
  },
  {
    id: "comment-41-2",
    authorInitials: "AD",
    authorName: "Trần Hùng Admin",
    timestamp: "27/06/2026 14:30",
    content:
      "Đính kèm bản scan HĐ nháp để AR review trước khi gửi khách.",
    attachments: [{ type: "file", fileName: "scan-hop-dong-nhap.pdf" }],
  },
];

const TICKET_41_CONTRACTS: TicketLinkedContract[] = [
  {
    id: "contract-hd-0187",
    name: "Hợp đồng phân phối — Midnight City (Remix)",
    code: "HD-2026-0187",
    status: "SIGNED",
  },
  {
    id: "contract-pl-0042",
    name: "Phụ lục 01 — Quyền khai thác YouTube",
    code: "PL-2026-0042",
    status: "SIGNED",
  },
];

const TICKET_41_COMPLETED_STEPS = buildCompletedProcessingSteps({
  [PROCESSING_STEP_IDS.AR_SUBMIT]: {
    actor: "Nguyễn Minh",
    timestamp: "27/06/2026 09:15",
  },
  [PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT]: {
    actor: "Phương Trang",
    timestamp: "27/06/2026 11:15",
  },
  [PROCESSING_STEP_IDS.AR_CONFIRM]: {
    actor: "Nguyễn Minh",
    timestamp: "27/06/2026 14:15",
  },
  [PROCESSING_STEP_IDS.COOPERATOR_STAMP]: {
    actor: "Hà Linh",
    timestamp: "27/06/2026 15:15",
  },
  [PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN]: {
    actor: "Phương Trang",
    timestamp: "27/06/2026 15:45",
  },
  [PROCESSING_STEP_IDS.AR_FINAL_CONFIRM]: {
    actor: "Phương Trang",
    timestamp: "27/06/2026 16:00",
  },
});

const MOCK_TICKET_DETAILS: Record<string, TicketDetail> = {
  /** TK-2026-0042 — Mới tạo · 2/7 Admin tạo hợp đồng */
  "ticket-42": {
    id: "ticket-42",
    code: "TK-2026-0042",
    status: "NEW",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "MEDIUM",
    createdAt: "30/06/2026 08:30",
    assignee: "",
    currentActorName: "Nguyễn Văn A",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: buildProcessingSteps(
      PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT,
      {
        [PROCESSING_STEP_IDS.AR_SUBMIT]: {
          actor: "Nguyễn Văn A",
          timestamp: "30/06/2026 08:30",
        },
      },
    ),
    assets: [
      assetFromCatalog(1, {
        id: "asset-diamonds",
        title: "Diamonds + And Pearls",
        assetCode: "TS-77201",
        partner: "Sonbros VN",
      }),
    ],
    contracts: [],
    comments: TICKET_42_COMMENTS,
  },

  /** TK-2026-0041 — Đang xử lý · 6/7 AR hoàn tất */
  "ticket-41": {
    id: "ticket-41",
    code: "TK-2026-0041",
    status: "IN_PROGRESS",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "HIGH",
    createdAt: "27/06/2026 09:15",
    assignee: "Phương Trang",
    currentActorName: "Nguyễn Minh",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: buildProcessingSteps(
      PROCESSING_STEP_IDS.AR_FINAL_CONFIRM,
      {
        [PROCESSING_STEP_IDS.AR_SUBMIT]: {
          actor: "Nguyễn Minh",
          timestamp: "27/06/2026 09:15",
        },
        [PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT]: {
          actor: "Phương Trang",
          timestamp: "27/06/2026 11:15",
        },
        [PROCESSING_STEP_IDS.AR_CONFIRM]: {
          actor: "Nguyễn Minh",
          timestamp: "27/06/2026 14:15",
        },
        [PROCESSING_STEP_IDS.COOPERATOR_STAMP]: {
          actor: "Hà Linh",
          timestamp: "27/06/2026 15:15",
        },
        [PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN]: {
          actor: "Phương Trang",
          timestamp: "27/06/2026 15:45",
        },
      },
    ),
    assets: [
      assetFromCatalog(0, {
        title: "Midnight City (Remix)",
        assetCode: "TS-88421",
        partner: "Alpha Records",
      }),
    ],
    contracts: TICKET_41_CONTRACTS,
    comments: TICKET_41_COMMENTS,
  },

  /** TK-2026-0041 hoàn tất — dùng cho demo trạng thái completed */
  "ticket-41-completed": {
    id: "ticket-41-completed",
    code: "TK-2026-0041",
    status: "COMPLETED",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "HIGH",
    createdAt: "27/06/2026 09:15",
    assignee: "Phương Trang",
    currentActorName: "Phương Trang",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: TICKET_41_COMPLETED_STEPS,
    assets: [
      assetFromCatalog(0, {
        title: "Midnight City (Remix)",
        assetCode: "TS-88421",
        partner: "Alpha Records",
      }),
    ],
    contracts: TICKET_41_CONTRACTS,
    comments: TICKET_41_COMMENTS,
  },

  /** TK-2026-0038 — SLA · 6/7 Upload scan */
  "ticket-38": {
    id: "ticket-38",
    code: "TK-2026-0038",
    status: "SLA",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "HIGH",
    createdAt: "25/06/2026 09:30",
    assignee: "Lê Phương",
    currentActorName: "Lê Phương",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: buildProcessingSteps(
      PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN,
      {
        [PROCESSING_STEP_IDS.AR_SUBMIT]: {
          actor: "Phạm Văn C",
          timestamp: "25/06/2026 09:30",
        },
        [PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT]: {
          actor: "Lê Phương",
          timestamp: "25/06/2026 14:00",
        },
        [PROCESSING_STEP_IDS.AR_CONFIRM]: {
          actor: "Phạm Văn C",
          timestamp: "26/06/2026 10:00",
        },
        [PROCESSING_STEP_IDS.COOPERATOR_STAMP]: {
          actor: "Hà Linh",
          timestamp: "26/06/2026 15:30",
        },
      },
    ),
    assets: [
      assetFromCatalog(3, {
        id: "asset-summer-breeze",
        title: "Summer Breeze EP",
        assetCode: "TS-66102",
        partner: "Beta Music Co",
      }),
    ],
    contracts: [
      {
        id: "contract-hd-0165",
        name: "Hợp đồng phân phối — Summer Breeze EP",
        code: "HD-2026-0165",
        status: "SIGNED",
      },
      {
        id: "contract-pl-0038",
        name: "Phụ lục 01 — Quyền khai thác Spotify",
        code: "PL-2026-0038",
        status: "SIGNED",
      },
    ],
    comments: TICKET_38_COMMENTS,
  },

  /** TK-2026-0035 — Đang xử lý · 3/7 AR confirm */
  "ticket-35": {
    id: "ticket-35",
    code: "TK-2026-0035",
    status: "IN_PROGRESS",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "MEDIUM",
    createdAt: "28/06/2026 09:00",
    assignee: "Hoàng An",
    currentActorName: "Trần Thị D",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: buildProcessingSteps(PROCESSING_STEP_IDS.AR_CONFIRM, {
      [PROCESSING_STEP_IDS.AR_SUBMIT]: {
        actor: "Trần Thị D",
        timestamp: "28/06/2026 09:00",
      },
      [PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT]: {
        actor: "Hoàng An",
        timestamp: "28/06/2026 10:15",
      },
    }),
    assets: [
      assetFromCatalog(0, {
        id: "asset-lost-tokyo",
        title: "Lost in Tokyo",
        assetCode: "TS-55990",
        partner: "Gamma Ent.",
        artists: "Văn Mai Hương",
      }),
    ],
    contracts: [
      {
        id: "contract-hd-0172",
        name: "Hợp đồng phân phối — Lost in Tokyo",
        code: "HD-2026-0172",
        status: "UNSIGNED",
      },
    ],
    comments: TICKET_35_COMMENTS,
  },

  /** TK-2026-0030 — Hoàn tất · 7/7 */
  "ticket-30": {
    id: "ticket-30",
    code: "TK-2026-0030",
    status: "COMPLETED",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority: "MEDIUM",
    createdAt: "20/06/2026 10:00",
    assignee: "Phạm Lan",
    currentActorName: "Phạm Lan",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    processingSteps: buildCompletedProcessingSteps({
      [PROCESSING_STEP_IDS.AR_SUBMIT]: {
        actor: "Hoàng Văn E",
        timestamp: "20/06/2026 10:00",
      },
      [PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT]: {
        actor: "Phạm Lan",
        timestamp: "20/06/2026 11:30",
      },
      [PROCESSING_STEP_IDS.AR_CONFIRM]: {
        actor: "Hoàng Văn E",
        timestamp: "20/06/2026 14:00",
      },
      [PROCESSING_STEP_IDS.COOPERATOR_STAMP]: {
        actor: "Hà Linh",
        timestamp: "20/06/2026 15:00",
      },
      [PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN]: {
        actor: "Phạm Lan",
        timestamp: "20/06/2026 15:45",
      },
      [PROCESSING_STEP_IDS.AR_FINAL_CONFIRM]: {
        actor: "Phạm Lan",
        timestamp: "20/06/2026 16:30",
      },
    }),
    assets: [
      assetFromCatalog(0, {
        id: "asset-echoes",
        title: "Echoes of Dawn",
        assetCode: "TS-44120",
        partner: "Delta Studio",
      }),
    ],
    contracts: [
      {
        id: "contract-hd-0150",
        name: "Hợp đồng phân phối — Echoes of Dawn",
        code: "HD-2026-0150",
        status: "SIGNED",
      },
    ],
    comments: TICKET_41_COMMENTS,
  },
};

const MOCK_CURRENT_USER = "Nguyễn Văn A";

function formatTicketTimestamp(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

export interface BuildNewTicketDetailInput {
  priority: TicketPriority;
  assets: SelectedAsset[];
}

export function buildNewTicketDetail({
  priority,
  assets,
}: BuildNewTicketDetailInput): TicketDetail {
  const createdAt = new Date();
  const id = `ticket-${createdAt.getTime()}`;
  const code = `TK-2026-${String(createdAt.getTime()).slice(-4)}`;

  return {
    id,
    code,
    status: "NEW",
    requestTypeLabel: "Tạo HĐ tài sản",
    priority,
    createdAt: formatTicketTimestamp(createdAt),
    assignee: "",
    assigneeOptions: EXTENDED_ASSIGNEE_OPTIONS,
    currentActorName: MOCK_CURRENT_USER,
    processingSteps: buildProcessingSteps(
      PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT,
      {
        [PROCESSING_STEP_IDS.AR_SUBMIT]: {
          actor: MOCK_CURRENT_USER,
          timestamp: formatTicketTimestamp(createdAt),
        },
      },
    ),
    assets,
    contracts: [],
    comments: [],
  };
}

export function getMockTicketDetail(id: string): TicketDetail | undefined {
  return MOCK_TICKET_DETAILS[id];
}
