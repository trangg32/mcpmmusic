"use client";

import { useState } from "react";
import { AssetCard } from "@/components/ticket/AssetCard";
import { CommentSection } from "@/components/ticket/CommentSection";
import {
  CreateContractForm,
  type CreateContractFormData,
} from "@/components/ticket/CreateContractForm";
import {
  UploadScanForm,
  type UploadScanFormData,
} from "@/components/ticket/UploadScanForm";
import { ContractCard, type ContractCardVariant } from "@/components/ticket/ContractCard";
import { ProcessingProgressCard } from "@/components/ticket/ProcessingProgressCard";
import { TicketDetailsHeader } from "@/components/ticket/TicketDetailsHeader";
import {
  TicketDetailsTabs,
  type TicketDetailsTab,
} from "@/components/ticket/TicketDetailsTabs";
import { TicketInfoCard } from "@/components/ticket/TicketInfoCard";
import {
  SendBackForm,
  type SendBackFormData,
} from "@/components/ticket/SendBackForm";
import { updateCreatedTicket } from "@/components/ticket/created-tickets-store";
import {
  advanceProcessingSteps,
  canSendBackProcessingSteps,
  getAssigneeForStep,
  getCompletedActorForStep,
  getCurrentProcessingStep,
  isLastProcessingStep,
  PROCESSING_STEP_IDS,
  sendBackProcessingSteps,
} from "@/components/ticket/ticket-workflow";
import { Card } from "@/design-system/components/ui/Card";
import type { ProcessingStep, TicketDetail, TicketLinkedContract } from "@/components/ticket/types";
import type { TicketStatus } from "@/design-system/constants/ticket";

export interface TicketDetailsPageProps {
  ticket: TicketDetail;
}

function formatWorkflowTimestamp(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

function getContractCardVariant(
  currentStep: ProcessingStep | undefined,
): ContractCardVariant {
  if (!currentStep) {
    return "review";
  }

  switch (currentStep.id) {
    case PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT:
      return "admin";
    case PROCESSING_STEP_IDS.COOPERATOR_STAMP:
      return "cooperator";
    case PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN:
      return "upload";
    default:
      return "review";
  }
}

export function TicketDetailsPage({ ticket }: TicketDetailsPageProps) {
  const [activeTab, setActiveTab] = useState<TicketDetailsTab>("overview");
  const [status, setStatus] = useState<TicketStatus>(ticket.status);
  const [assignee, setAssignee] = useState(ticket.assignee);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>(
    ticket.processingSteps,
  );
  const [assets, setAssets] = useState(ticket.assets);
  const [contracts, setContracts] = useState(ticket.contracts);
  const [isCreateContractOpen, setIsCreateContractOpen] = useState(false);
  const [isUploadScanOpen, setIsUploadScanOpen] = useState(false);
  const [uploadScanContractId, setUploadScanContractId] = useState<string | null>(
    null,
  );
  const [isSendBackOpen, setIsSendBackOpen] = useState(false);

  const isCompleted = status === "COMPLETED";
  const currentStep = getCurrentProcessingStep(processingSteps);
  const canSendBack = canSendBackProcessingSteps(processingSteps);
  const isArSubmitStep = currentStep?.id === PROCESSING_STEP_IDS.AR_SUBMIT;
  const isAdminCreateContractStep =
    currentStep?.id === PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT;
  const isCooperatorStampStep =
    currentStep?.id === PROCESSING_STEP_IDS.COOPERATOR_STAMP;
  const isAdminUploadScanStep =
    currentStep?.id === PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN;
  const contractCardVariant = isCompleted
    ? "review"
    : getContractCardVariant(currentStep);

  const handleSendBack = () => {
    if (!canSendBack) {
      return;
    }

    setIsSendBackOpen(true);
  };

  const handleCloseSendBack = () => {
    setIsSendBackOpen(false);
  };

  const handleSubmitSendBack = (data: SendBackFormData) => {
    const timestamp = formatWorkflowTimestamp(new Date());
    const nextSteps = sendBackProcessingSteps(
      processingSteps,
      ticket.currentActorName,
      timestamp,
      data.reason,
    );
    const nextStep = getCurrentProcessingStep(nextSteps);
    const nextAssignee = nextStep
      ? getAssigneeForStep(
          nextStep.id,
          ticket.currentActorName,
          nextSteps,
          ticket.assigneeOptions,
        )
      : assignee;

    setProcessingSteps(nextSteps);
    setAssignee(nextAssignee);
    setIsSendBackOpen(false);
    updateCreatedTicket(
      ticket.id,
      { processingSteps: nextSteps, assignee: nextAssignee },
      ticket,
    );

    // API integration: POST /api/tickets/:id/send-back — pending backend
    console.info("Send back ticket", {
      ticketId: ticket.id,
      reason: data.reason,
    });
  };

  const handleConfirm = () => {
    if (!currentStep || isCompleted) {
      return;
    }

    const timestamp = formatWorkflowTimestamp(new Date());
    const completedActor = getCompletedActorForStep(
      currentStep.id,
      ticket.currentActorName,
      assignee,
    );
    const nextSteps = advanceProcessingSteps(
      processingSteps,
      completedActor,
      timestamp,
    );
    const nextStep = getCurrentProcessingStep(nextSteps);
    const nextAssignee = nextStep
      ? getAssigneeForStep(
          nextStep.id,
          ticket.currentActorName,
          nextSteps,
          ticket.assigneeOptions,
        )
      : assignee;
    const nextStatus = isLastProcessingStep(currentStep.id)
      ? "COMPLETED"
      : status === "NEW"
        ? "IN_PROGRESS"
        : status;

    setProcessingSteps(nextSteps);
    setStatus(nextStatus);
    setAssignee(nextAssignee);
    updateCreatedTicket(
      ticket.id,
      {
        processingSteps: nextSteps,
        status: nextStatus,
        assignee: nextAssignee,
        assets,
        contracts,
      },
      ticket,
    );

    // API integration: POST /api/tickets/:id/confirm — pending backend
    console.info("Confirm ticket", {
      ticketId: ticket.id,
      stepId: currentStep.id,
      nextStepId: getCurrentProcessingStep(nextSteps)?.id,
    });
  };

  const handleCreateContract = () => {
    setIsCreateContractOpen(true);
  };

  const handleCloseCreateContract = () => {
    setIsCreateContractOpen(false);
  };

  const handleSubmitCreateContract = (data: CreateContractFormData) => {
    const newContract: TicketLinkedContract = {
      id: `contract-${Date.now()}`,
      name: data.contractName,
      code: data.contractCode,
      status: "UNSIGNED",
    };

    setContracts((prev) => [...prev, newContract]);

    // API integration: POST /api/contracts — pending backend
    console.info("Create contract from ticket", {
      ticketId: ticket.id,
      ...data,
    });
    setIsCreateContractOpen(false);
  };

  const handleEditAsset = (assetId: string) => {
    // API integration: navigate to asset edit on CMS — pending backend
    console.info("Edit asset", { ticketId: ticket.id, assetId });
  };

  const handleDeselectAsset = (assetId: string) => {
    setAssets((prev) =>
      prev
        .filter((asset) => asset.id !== assetId)
        .map((asset, index) => ({ ...asset, index: index + 1 })),
    );

    // API integration: DELETE /api/tickets/:id/assets/:assetId — pending backend
    console.info("Deselect asset", { ticketId: ticket.id, assetId });
  };

  const handleEditContract = (contractId: string) => {
    // API integration: navigate to contract edit — pending backend
    console.info("Edit contract", { ticketId: ticket.id, contractId });
  };

  const handleViewContract = (contractId: string) => {
    // API integration: navigate to contract detail — pending backend
    console.info("View contract", { ticketId: ticket.id, contractId });
  };

  const handleInsertLegalSeal = (contractId: string) => {
    // API integration: navigate to legal seal form on CMS — pending backend
    console.info("Insert legal seal", { ticketId: ticket.id, contractId });
  };

  const handleUploadScan = (contractId: string) => {
    setUploadScanContractId(contractId);
    setIsUploadScanOpen(true);
  };

  const handleCloseUploadScan = () => {
    setIsUploadScanOpen(false);
    setUploadScanContractId(null);
  };

  const handleSubmitUploadScan = (data: UploadScanFormData) => {
    // API integration: POST /api/contracts/:id/scan — pending backend
    console.info("Upload scan", {
      ticketId: ticket.id,
      contractId: data.contractId,
      fileName: data.scanFile.name,
    });
    handleCloseUploadScan();
  };

  return (
    <div className="flex flex-col gap-5">
      <TicketDetailsHeader
        code={ticket.code}
        status={status}
        readOnly={isCompleted}
        onSendBack={
          isCompleted || !canSendBack ? undefined : handleSendBack
        }
        onConfirm={isCompleted ? undefined : handleConfirm}
      />

      <TicketDetailsTabs activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === "overview" ? (
        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-start gap-5 lg:flex-row">
            <div className="flex w-full shrink-0 flex-col gap-5 lg:w-[360px]">
              <TicketInfoCard ticket={ticket} />
              <ProcessingProgressCard
                steps={processingSteps}
                assignee={assignee}
                assigneeOptions={ticket.assigneeOptions}
                onAssigneeChange={setAssignee}
                readOnly={isCompleted}
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-5">
              <Card title="Tài sản">
                <div className="flex flex-col gap-4">
                  {assets.map((asset) => (
                    <AssetCard
                      key={asset.id}
                      asset={asset}
                      readOnly={!isArSubmitStep}
                      defaultExpanded
                      onEdit={isArSubmitStep ? handleEditAsset : undefined}
                      onDeselect={isArSubmitStep ? handleDeselectAsset : undefined}
                    />
                  ))}
                </div>
              </Card>

              <ContractCard
                contracts={contracts}
                variant={contractCardVariant}
                onCreateContract={
                  !isCompleted && isAdminCreateContractStep
                    ? handleCreateContract
                    : undefined
                }
                onEditContract={
                  !isCompleted && isAdminCreateContractStep
                    ? handleEditContract
                    : undefined
                }
                onInsertLegalSeal={
                  !isCompleted && isCooperatorStampStep
                    ? handleInsertLegalSeal
                    : undefined
                }
                onUploadScan={
                  !isCompleted && isAdminUploadScanStep ? handleUploadScan : undefined
                }
                onViewContract={handleViewContract}
              />
            </div>
          </div>

          <CommentSection comments={ticket.comments} />
        </div>
      ) : (
        <Card>
          <p className="text-[15px] leading-6 text-text-secondary">
            Nội dung tab Lịch sử sẽ được bổ sung khi có API.
          </p>
        </Card>
      )}

      {!isCompleted && isAdminCreateContractStep ? (
        <CreateContractForm
          open={isCreateContractOpen}
          onClose={handleCloseCreateContract}
          onSubmit={handleSubmitCreateContract}
        />
      ) : null}

      {!isCompleted && isAdminUploadScanStep ? (
        <UploadScanForm
          open={isUploadScanOpen}
          contractId={uploadScanContractId}
          onClose={handleCloseUploadScan}
          onSubmit={handleSubmitUploadScan}
        />
      ) : null}

      {!isCompleted ? (
        <SendBackForm
          open={isSendBackOpen}
          onClose={handleCloseSendBack}
          onSubmit={handleSubmitSendBack}
        />
      ) : null}
    </div>
  );
}
