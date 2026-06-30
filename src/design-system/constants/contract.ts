export const CONTRACT_CLASSIFICATION_OPTIONS = [
  { value: "CONTRACT", label: "Hợp đồng" },
] as const;

export const CONTRACT_TYPE_OPTIONS = [
  { value: "INDIVIDUAL", label: "Hợp đồng cá nhân" },
] as const;

export const CONTRACT_TEMPLATE_OPTIONS = [
  { value: "TWO_PARTY", label: "Hợp đồng 2 bên" },
] as const;

export type ContractClassification =
  (typeof CONTRACT_CLASSIFICATION_OPTIONS)[number]["value"];

export type ContractType = (typeof CONTRACT_TYPE_OPTIONS)[number]["value"];

export type ContractTemplate =
  (typeof CONTRACT_TEMPLATE_OPTIONS)[number]["value"];

export type ContractCreationMode = "manual" | "template";

export const UNSIGNED_CONTRACT_FILE_ACCEPT = ".jpg,.jpeg,.png";

export const UNSIGNED_CONTRACT_FILE_MAX_BYTES = 5 * 1024 * 1024;

/** Contract lifecycle status — values from Figma Ticket Detail */
export const CONTRACT_STATUS = {
  UNSIGNED: { value: "UNSIGNED", label: "Chưa ký" },
  SIGNED: { value: "SIGNED", label: "Đã ký" },
} as const;

export type ContractStatus =
  (typeof CONTRACT_STATUS)[keyof typeof CONTRACT_STATUS]["value"];

export function getContractStatusLabel(value: ContractStatus): string {
  const entry = Object.values(CONTRACT_STATUS).find((s) => s.value === value);
  if (!entry) {
    throw new Error(`Unknown contract status: ${value}`);
  }
  return entry.label;
}

export const TICKET_EDIT_CONTRACT_TOOLTIP =
  "Click button này sẽ mở form chỉnh sửa hợp đồng hiện tại trên CMS";

export const TICKET_VIEW_CONTRACT_TOOLTIP =
  "Click button này sẽ mở form xem hợp đồng hiện tại trên CMS";

export const TICKET_INSERT_LEGAL_SEAL_TOOLTIP =
  "Click button này hệ thống tự động chèn dấu legal & mở trang chi tiết hợp đồng để user review";

export const TICKET_UPLOAD_SCAN_TOOLTIP =
  "Click button này để upload bản scan có dấu hai bên lên hợp đồng";
