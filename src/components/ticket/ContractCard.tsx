import { Button } from "@/design-system/components/ui/Button";
import { Card } from "@/design-system/components/ui/Card";
import { ContractStatusBadge } from "@/design-system/components/ui/ContractStatusBadge";
import { Tooltip } from "@/design-system/components/ui/Tooltip";
import {
  TICKET_EDIT_CONTRACT_TOOLTIP,
  TICKET_INSERT_LEGAL_SEAL_TOOLTIP,
  TICKET_UPLOAD_SCAN_TOOLTIP,
  TICKET_VIEW_CONTRACT_TOOLTIP,
} from "@/design-system/constants/contract";
import type { TicketLinkedContract } from "@/components/ticket/types";

export type ContractCardVariant = "admin" | "review" | "cooperator" | "upload";

export interface ContractCardProps {
  contracts: TicketLinkedContract[];
  variant?: ContractCardVariant;
  onCreateContract?: () => void;
  onEditContract?: (contractId: string) => void;
  onInsertLegalSeal?: (contractId: string) => void;
  onUploadScan?: (contractId: string) => void;
  onViewContract?: (contractId: string) => void;
}

function ContractRow({
  contract,
  variant,
  onEdit,
  onInsertLegalSeal,
  onUploadScan,
  onView,
}: {
  contract: TicketLinkedContract;
  variant: ContractCardVariant;
  onEdit?: () => void;
  onInsertLegalSeal?: () => void;
  onUploadScan?: () => void;
  onView?: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border-card bg-[#f7f7fa] px-3.5 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[15px] font-semibold leading-6 text-text-link">
          {contract.name}
        </p>
        <p className="text-[13px] leading-4 text-text-label">{contract.code}</p>
      </div>
      <ContractStatusBadge status={contract.status} />
      <div className="flex shrink-0 items-center gap-2">
        {variant === "admin" ? (
          <Tooltip content={TICKET_EDIT_CONTRACT_TOOLTIP}>
            <button
              type="button"
              onClick={onEdit}
              className="rounded border border-text-link bg-background-card px-3 py-1.5 text-[13px] font-medium leading-normal text-text-link transition-colors hover:bg-badge-info"
            >
              Chỉnh sửa
            </button>
          </Tooltip>
        ) : null}
        {variant === "cooperator" ? (
          <Tooltip content={TICKET_INSERT_LEGAL_SEAL_TOOLTIP}>
            <button
              type="button"
              onClick={onInsertLegalSeal}
              className="rounded border border-text-link bg-background-card px-3 py-1.5 text-[13px] font-medium leading-normal text-text-link transition-colors hover:bg-badge-info"
            >
              Chèn dấu legal
            </button>
          </Tooltip>
        ) : null}
        {variant === "upload" ? (
          <Tooltip content={TICKET_UPLOAD_SCAN_TOOLTIP}>
            <button
              type="button"
              onClick={onUploadScan}
              className="rounded border border-text-link bg-background-card px-3 py-1.5 text-[13px] font-medium leading-normal text-text-link transition-colors hover:bg-badge-info"
            >
              Upload bản scan
            </button>
          </Tooltip>
        ) : null}
        <Tooltip content={TICKET_VIEW_CONTRACT_TOOLTIP}>
          <button
            type="button"
            onClick={onView}
            className="rounded border border-text-link bg-background-card px-3 py-1.5 text-[13px] font-medium leading-normal text-text-link transition-colors hover:bg-badge-info"
          >
            Xem
          </button>
        </Tooltip>
      </div>
    </div>
  );
}

export function ContractCard({
  contracts,
  variant = "admin",
  onCreateContract,
  onEditContract,
  onInsertLegalSeal,
  onUploadScan,
  onViewContract,
}: ContractCardProps) {
  const hasContracts = contracts.length > 0;

  return (
    <Card title="Hợp đồng">
      {hasContracts ? (
        <>
          <p className="text-sm leading-normal text-[#474d54]">
            {contracts.length} hồ sơ đã tạo từ ticket này
          </p>
          <div className="flex flex-col gap-2">
            {contracts.map((contract) => (
              <ContractRow
                key={contract.id}
                contract={contract}
                variant={variant}
                onEdit={() => onEditContract?.(contract.id)}
                onInsertLegalSeal={() => onInsertLegalSeal?.(contract.id)}
                onUploadScan={() => onUploadScan?.(contract.id)}
                onView={() => onViewContract?.(contract.id)}
              />
            ))}
          </div>
          {variant === "admin" ? (
            <Button className="w-full" onClick={onCreateContract}>
              + Tạo hợp đồng
            </Button>
          ) : null}
        </>
      ) : (
        <>
          <p className="text-sm leading-normal text-[#474d54]">
            Chưa tạo HĐ từ ticket
          </p>
          {variant === "admin" ? (
            <Button onClick={onCreateContract}>Tạo hợp đồng</Button>
          ) : null}
        </>
      )}
    </Card>
  );
}
