import type { ContractStatus } from "@/design-system/constants/contract";
import type {
  TicketPriority,
  TicketStatus,
} from "@/design-system/constants/ticket";

export interface AssetMetadata {
  youtube: string;
  spotify: string;
  trackTitle: string;
  singleCode: string;
  upc: string;
  producer: string;
  composer: string;
  explicit: string;
  typeOfAudio: string;
  typeOfVideo: string;
  releaseDate: string;
  originalReleaseDate: string;
  label: string;
  dpssDistribution: string;
  submissionStatus: string;
  youtubeSrAt: string;
  takedownDate: string;
  expiryDate: string;
  copyright: string;
  phonographicRights: string;
}

export interface AssetCatalogItem {
  id: string;
  title: string;
  assetCode: string;
  partner: string;
  artists: string;
  metadata: AssetMetadata;
}

export interface SelectedAsset extends AssetCatalogItem {
  index: number;
}

export interface TicketListItem {
  id: string;
  code: string;
  requestTypeLabel: string;
  assetTitle: string;
  assetCode: string;
  partner: string;
  processingStep: string;
  assignee: string | null;
  status: TicketStatus;
  creator: string;
}

export type ProcessingStepStatus = "completed" | "current" | "pending";

export interface ProcessingStepSendBack {
  actor: string;
  timestamp: string;
  reason: string;
}

export interface ProcessingStep {
  id: string;
  label: string;
  status: ProcessingStepStatus;
  actor?: string;
  timestamp?: string;
  sendBack?: ProcessingStepSendBack;
}

export type TicketCommentAttachment =
  | { type: "image" }
  | { type: "file"; fileName: string };

export interface TicketComment {
  id: string;
  authorInitials: string;
  authorName: string;
  timestamp: string;
  content: string;
  attachments?: TicketCommentAttachment[];
  replies?: TicketComment[];
}

export interface TicketLinkedContract {
  id: string;
  name: string;
  code: string;
  status: ContractStatus;
}

export interface TicketDetail {
  id: string;
  code: string;
  status: TicketStatus;
  requestTypeLabel: string;
  priority: TicketPriority;
  createdAt: string;
  assignee: string;
  assigneeOptions: readonly { value: string; label: string }[];
  currentActorName: string;
  processingSteps: ProcessingStep[];
  assets: SelectedAsset[];
  contracts: TicketLinkedContract[];
  comments: TicketComment[];
}
