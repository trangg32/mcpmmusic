"use client";

import { useId } from "react";
import { Card } from "@/design-system/components/ui/Card";
import { cn } from "@/design-system/utils/cn";
import type { ProcessingStep, ProcessingStepStatus } from "@/components/ticket/types";

export interface ProcessingProgressCardProps {
  steps: ProcessingStep[];
  assignee: string;
  assigneeOptions: readonly { value: string; label: string }[];
  onAssigneeChange: (value: string) => void;
  /** Ticket hoàn tất — chỉ hiển thị timeline, không có Assignee */
  readOnly?: boolean;
}

function ChevronDownIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 10l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TimelineNode({ status }: { status: ProcessingStepStatus }) {
  if (status === "completed") {
    return (
      <div className="flex size-5 shrink-0 items-center justify-center rounded-full bg-timeline-completed">
        <span className="text-[11px] font-medium leading-none text-white">✓</span>
      </div>
    );
  }

  if (status === "current") {
    return (
      <div className="flex h-5 w-6 shrink-0 items-center justify-center">
        <div className="h-5 w-2 shrink-0 rounded-full bg-timeline-current" />
      </div>
    );
  }

  return (
    <div className="size-5 shrink-0 rounded-full border-2 border-border-default bg-background-card" />
  );
}

function TimelineStep({
  step,
  isFirst,
  isLast,
  previousStatus,
}: {
  step: ProcessingStep;
  isFirst: boolean;
  isLast: boolean;
  previousStatus?: ProcessingStepStatus;
}) {
  const isCurrent = step.status === "current";
  const isPending = step.status === "pending";
  const topConnectorCompleted = previousStatus === "completed";
  const bottomConnectorCompleted = step.status === "completed";

  return (
    <div className="flex gap-3">
      <div className="relative flex w-6 shrink-0 flex-col items-center self-stretch">
        {!isFirst ? (
          <div
            className={cn(
              "absolute left-1/2 top-0 h-2.5 w-0.5 -translate-x-1/2 -translate-y-full",
              topConnectorCompleted
                ? "bg-timeline-completed"
                : "bg-timeline-connector",
            )}
          />
        ) : null}
        <TimelineNode status={step.status} />
        {!isLast ? (
          <div
            className={cn(
              "w-0.5 flex-1",
              bottomConnectorCompleted
                ? "bg-timeline-completed"
                : "bg-timeline-connector",
            )}
          />
        ) : null}
      </div>
      <div className={cn("min-w-0 flex-1 flex flex-col gap-1", !isLast && "pb-3")}>
        <div className="flex h-5 items-center">
          <p
            className={cn(
              "text-[15px] leading-5",
              isCurrent && "font-semibold text-[#474d54]",
              step.status === "completed" && "text-[#474d54]",
              isPending && "text-text-secondary",
            )}
          >
            {step.label}
          </p>
        </div>
        {step.actor || step.timestamp ? (
          <p className="text-[13px] leading-4 text-text-secondary">
            {[step.actor, step.timestamp].filter(Boolean).join(" · ")}
          </p>
        ) : null}
        {step.sendBack ? (
          <>
            <p className="text-[13px] leading-normal text-status-progress-text">
              Sent back bởi {step.sendBack.actor}
              <br />
              {step.sendBack.timestamp}
            </p>
            <div className="w-full rounded bg-status-progress-bg px-2 py-1.5">
              <p className="text-[13px] leading-normal text-[#474d54]">
                Lý do: {step.sendBack.reason}
              </p>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}

export function ProcessingProgressCard({
  steps,
  assignee,
  assigneeOptions,
  onAssigneeChange,
  readOnly = false,
}: ProcessingProgressCardProps) {
  const assigneeId = useId();

  return (
    <Card title="Tiến độ xử lý">
      <div className="flex flex-col">
        {steps.map((step, index) => (
          <TimelineStep
            key={step.id}
            step={step}
            isFirst={index === 0}
            isLast={index === steps.length - 1}
            previousStatus={steps[index - 1]?.status}
          />
        ))}
      </div>

      {!readOnly ? (
        <div className="flex flex-col gap-2">
          <label
            htmlFor={assigneeId}
            className="text-[13px] font-medium leading-4 text-text-secondary"
          >
            Assignee
          </label>
          <div className="relative">
            <select
              id={assigneeId}
              value={assignee}
              onChange={(e) => onAssigneeChange(e.target.value)}
              className="h-11 w-full appearance-none rounded border border-border-default bg-background-card py-2.5 pl-3 pr-10 text-[15px] leading-6 text-text-primary outline-none focus:border-text-info focus:ring-1 focus:ring-text-info"
            >
              {assigneeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary">
              <ChevronDownIcon />
            </span>
          </div>
        </div>
      ) : null}
    </Card>
  );
}
