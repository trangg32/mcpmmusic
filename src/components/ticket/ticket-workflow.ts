import type { ProcessingStep } from "@/components/ticket/types";

export const PROCESSING_STEP_IDS = {
  AR_SUBMIT: "ar-submit",
  ADMIN_CREATE_CONTRACT: "admin-create-contract",
  AR_CONFIRM: "ar-confirm",
  COOPERATOR_STAMP: "cooperator-stamp",
  ADMIN_UPLOAD_SCAN: "admin-upload-scan",
  AR_FINAL_CONFIRM: "ar-final-confirm",
} as const;

export type ProcessingStepId =
  (typeof PROCESSING_STEP_IDS)[keyof typeof PROCESSING_STEP_IDS];

export function getCurrentProcessingStep(
  steps: ProcessingStep[],
): ProcessingStep | undefined {
  return steps.find((step) => step.status === "current");
}

export function advanceProcessingSteps(
  steps: ProcessingStep[],
  completedActor?: string,
  completedTimestamp?: string,
): ProcessingStep[] {
  const currentIndex = steps.findIndex((step) => step.status === "current");
  if (currentIndex === -1) {
    return steps;
  }

  return steps.map((step, index) => {
    if (index === currentIndex) {
      return {
        ...step,
        status: "completed",
        actor: completedActor ?? step.actor,
        timestamp: completedTimestamp ?? step.timestamp,
      };
    }

    if (index === currentIndex + 1) {
      return {
        ...step,
        status: "current",
      };
    }

    return step;
  });
}

export function canSendBackProcessingSteps(steps: ProcessingStep[]): boolean {
  const currentIndex = steps.findIndex((step) => step.status === "current");
  return currentIndex > 0;
}

export function sendBackProcessingSteps(
  steps: ProcessingStep[],
  sendBackActor: string,
  sendBackTimestamp: string,
  reason: string,
): ProcessingStep[] {
  const currentIndex = steps.findIndex((step) => step.status === "current");
  if (currentIndex <= 0) {
    return steps;
  }

  const targetIndex = currentIndex - 1;

  return steps.map((step, index) => {
    if (index === targetIndex) {
      return {
        ...step,
        status: "current",
        actor: undefined,
        timestamp: undefined,
        sendBack: {
          actor: sendBackActor,
          timestamp: sendBackTimestamp,
          reason,
        },
      };
    }

    if (index > targetIndex) {
      return {
        ...step,
        status: "pending",
        actor: undefined,
        timestamp: undefined,
        sendBack: undefined,
      };
    }

    return step;
  });
}

export function isLastProcessingStep(stepId: string): boolean {
  return stepId === PROCESSING_STEP_IDS.AR_FINAL_CONFIRM;
}

const AR_PROCESSING_STEP_IDS = new Set<string>([
  PROCESSING_STEP_IDS.AR_SUBMIT,
  PROCESSING_STEP_IDS.AR_CONFIRM,
  PROCESSING_STEP_IDS.AR_FINAL_CONFIRM,
]);

export function getCompletedActorForStep(
  stepId: string,
  currentActorName: string,
  assignee: string,
): string {
  if (AR_PROCESSING_STEP_IDS.has(stepId)) {
    return currentActorName;
  }

  if (assignee) {
    return assignee;
  }

  return currentActorName;
}

const ADMIN_PROCESSING_STEP_IDS = new Set<string>([
  PROCESSING_STEP_IDS.ADMIN_CREATE_CONTRACT,
  PROCESSING_STEP_IDS.ADMIN_UPLOAD_SCAN,
]);

function findStepActor(
  steps: ProcessingStep[],
  stepId: string,
): string | undefined {
  const step = steps.find((item) => item.id === stepId);
  return step?.actor;
}

function findAdminActor(steps: ProcessingStep[]): string | undefined {
  for (const adminStepId of ADMIN_PROCESSING_STEP_IDS) {
    const actor = findStepActor(steps, adminStepId);
    if (actor) {
      return actor;
    }
  }

  return undefined;
}

export function getAssigneeForStep(
  stepId: string,
  currentActorName: string,
  processingSteps: ProcessingStep[],
  assigneeOptions: readonly { value: string; label: string }[],
): string {
  if (AR_PROCESSING_STEP_IDS.has(stepId)) {
    return currentActorName;
  }

  const directActor = findStepActor(processingSteps, stepId);
  if (directActor) {
    return directActor;
  }

  if (ADMIN_PROCESSING_STEP_IDS.has(stepId)) {
    const adminActor = findAdminActor(processingSteps);
    if (adminActor) {
      return adminActor;
    }

    const firstAdminOption = assigneeOptions.find((option) => option.value !== "");
    if (firstAdminOption) {
      return firstAdminOption.value;
    }
  }

  if (stepId === PROCESSING_STEP_IDS.COOPERATOR_STAMP) {
    return "";
  }

  return "";
}

export function isWorkflowFullyCompleted(steps: ProcessingStep[]): boolean {
  return (
    steps.length > 0 &&
    steps.every((step) => step.status === "completed")
  );
}
