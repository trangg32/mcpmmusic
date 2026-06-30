"use client";

import { cn } from "@/design-system/utils/cn";

export type TicketDetailsTab = "overview" | "history";

const TABS: { id: TicketDetailsTab; label: string }[] = [
  { id: "overview", label: "Tổng quan" },
  { id: "history", label: "Lịch sử" },
];

export interface TicketDetailsTabsProps {
  activeTab: TicketDetailsTab;
  onChange: (tab: TicketDetailsTab) => void;
}

export function TicketDetailsTabs({
  activeTab,
  onChange,
}: TicketDetailsTabsProps) {
  return (
    <div className="flex items-start bg-background-card">
      {TABS.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className="flex flex-col items-stretch"
          >
            <span
              className={cn(
                "px-3 py-3 text-[15px] font-medium leading-6",
                isActive ? "text-status-new-text" : "text-text-secondary",
              )}
            >
              {tab.label}
            </span>
            <span
              className={cn(
                "h-1 rounded-t",
                isActive ? "bg-status-new-text" : "bg-transparent",
              )}
            />
          </button>
        );
      })}
    </div>
  );
}
