"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { FilterDropdown } from "@/design-system/components/ui/FilterDropdown";
import { PageHeader } from "@/design-system/components/layout/PageHeader";
import { TicketStatusBadge } from "@/design-system/components/ui/TicketStatusBadge";
import {
  TICKET_LIST_PAGE_SIZE_OPTIONS,
  type TicketListPageSize,
} from "@/design-system/constants/ticket";
import { cn } from "@/design-system/utils/cn";
import {
  getMockTicketList,
  TICKET_LIST_FILTER_OPTIONS,
} from "@/components/ticket/ticket-list-mock-data";
import type { TicketListItem } from "@/components/ticket/types";

function PlusIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 5v14M5 12h14"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 16l4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EllipsisIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="6" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="18" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14 7l-5 5 5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M10 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TableCheckbox({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      aria-label={ariaLabel}
      className="size-5 shrink-0 rounded border-border-default accent-brand-sun-300"
    />
  );
}

function LabelSubtextCell({
  label,
  subtext,
  className,
}: {
  label: React.ReactNode;
  subtext: string;
  className?: string;
}) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1 py-2", className)}>
      <span className="truncate text-[15px] font-medium leading-6 text-text-primary">
        {label}
      </span>
      <span className="truncate text-[13px] leading-4 text-text-secondary">
        {subtext}
      </span>
    </div>
  );
}

function TicketListRow({
  ticket,
  selected,
  onSelect,
  highlighted,
}: {
  ticket: TicketListItem;
  selected: boolean;
  onSelect: (checked: boolean) => void;
  highlighted?: boolean;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[44px_minmax(140px,1.2fr)_minmax(160px,1.4fr)_minmax(100px,1fr)_minmax(120px,1fr)_minmax(100px,0.9fr)_minmax(110px,0.9fr)_44px] items-center gap-3 rounded-lg px-3",
        highlighted && "bg-background-page",
      )}
    >
      <div className="flex h-[60px] items-center justify-center">
        <TableCheckbox
          checked={selected}
          onChange={onSelect}
          ariaLabel={`Chọn ${ticket.code}`}
        />
      </div>
      <LabelSubtextCell
        label={
          <Link
            href={`/tickets/${ticket.id}`}
            className="truncate text-text-link hover:underline"
          >
            {ticket.code}
          </Link>
        }
        subtext={ticket.requestTypeLabel}
      />
      <LabelSubtextCell label={ticket.assetTitle} subtext={ticket.assetCode} />
      <span className="truncate py-[18px] text-[15px] leading-6 text-text-primary">
        {ticket.partner}
      </span>
      <span className="truncate py-[18px] text-[15px] leading-6 text-text-primary">
        {ticket.processingStep}
      </span>
      <span className="truncate py-[18px] text-[15px] leading-6 text-text-primary">
        {ticket.assignee ?? "—"}
      </span>
      <div className="py-[18px]">
        <TicketStatusBadge status={ticket.status} />
      </div>
      <div className="flex items-center justify-center py-2">
        <button
          type="button"
          aria-label={`Thao tác cho ${ticket.code}`}
          className="flex size-11 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-ghost-hover hover:text-text-primary"
        >
          <EllipsisIcon />
        </button>
      </div>
    </div>
  );
}

function filterTickets(
  tickets: TicketListItem[],
  searchQuery: string,
  assigneeFilter: string,
  statusFilter: string,
  creatorFilter: string,
): TicketListItem[] {
  const query = searchQuery.trim().toLowerCase();

  return tickets.filter((ticket) => {
    if (assigneeFilter && ticket.assignee !== assigneeFilter) {
      return false;
    }
    if (statusFilter && ticket.status !== statusFilter) {
      return false;
    }
    if (creatorFilter && ticket.creator !== creatorFilter) {
      return false;
    }
    if (!query) {
      return true;
    }

    const haystack = [
      ticket.code,
      ticket.assetTitle,
      ticket.assetCode,
      ticket.partner,
      ticket.requestTypeLabel,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function TicketListPage() {
  const allTickets = useMemo(() => getMockTicketList(), []);
  const [searchQuery, setSearchQuery] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [creatorFilter, setCreatorFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<TicketListPageSize>(
    TICKET_LIST_PAGE_SIZE_OPTIONS[0],
  );
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const filteredTickets = useMemo(
    () =>
      filterTickets(
        allTickets,
        searchQuery,
        assigneeFilter,
        statusFilter,
        creatorFilter,
      ),
    [allTickets, searchQuery, assigneeFilter, statusFilter, creatorFilter],
  );

  const totalCount = filteredTickets.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const pageEnd = Math.min(currentPage * pageSize, totalCount);

  const pageTickets = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredTickets.slice(start, start + pageSize);
  }, [filteredTickets, currentPage, pageSize]);

  const allPageSelected =
    pageTickets.length > 0 &&
    pageTickets.every((ticket) => selectedIds.has(ticket.id));

  const handleToggleAll = (checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      for (const ticket of pageTickets) {
        if (checked) {
          next.add(ticket.id);
        } else {
          next.delete(ticket.id);
        }
      }
      return next;
    });
  };

  const handleToggleOne = (id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="Danh sách ticket"
        action={
          <Link href="/tickets/create">
            <Button className="gap-3">
              <PlusIcon />
              Tạo ticket
            </Button>
          </Link>
        }
      />

      <section className="overflow-hidden rounded-xl bg-background-card px-2 py-3">
        <div className="flex flex-wrap items-start gap-3 p-3">
          <div className="flex min-w-[280px] flex-1 items-stretch">
            <FilterDropdown
              label="Loại ticket"
              value="ticket"
              onChange={() => {}}
              options={[{ value: "ticket", label: "Ticket" }]}
              rounded="left"
              className="shrink-0"
            />
            <div className="flex min-w-0 flex-1 items-center gap-3 border border-l-0 border-border-default bg-background-card px-2 py-1.5 rounded-r">
              <span className="shrink-0 text-text-secondary">
                <SearchIcon />
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Tìm kiếm theo tên mã ticket, tài sản, đối tác...."
                className="min-w-0 flex-1 bg-transparent text-[15px] leading-6 text-text-primary outline-none placeholder:text-text-secondary"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-stretch">
            <FilterDropdown
              label="Assignee"
              value={assigneeFilter}
              onChange={(value) => {
                setAssigneeFilter(value);
                setPage(1);
              }}
              options={TICKET_LIST_FILTER_OPTIONS.assignees}
              placeholder="Assignee"
              rounded="left"
            />
            <FilterDropdown
              label="Trạng thái"
              value={statusFilter}
              onChange={(value) => {
                setStatusFilter(value);
                setPage(1);
              }}
              options={TICKET_LIST_FILTER_OPTIONS.statuses}
              placeholder="Trạng thái"
              rounded="middle"
              className="-ml-px"
            />
            <FilterDropdown
              label="Người tạo"
              value={creatorFilter}
              onChange={(value) => {
                setCreatorFilter(value);
                setPage(1);
              }}
              options={TICKET_LIST_FILTER_OPTIONS.creators}
              placeholder="Người tạo"
              rounded="right"
              className="-ml-px"
            />
          </div>
        </div>

        <div className="px-3 py-1">
          <div className="grid grid-cols-[44px_minmax(140px,1.2fr)_minmax(160px,1.4fr)_minmax(100px,1fr)_minmax(120px,1fr)_minmax(100px,0.9fr)_minmax(110px,0.9fr)_44px] items-center gap-3 px-3">
            <div className="flex h-[60px] items-center justify-center">
              <TableCheckbox
                checked={allPageSelected}
                onChange={handleToggleAll}
                ariaLabel="Chọn tất cả ticket trên trang"
              />
            </div>
            {[
              "Mã ticket",
              "Tài sản",
              "Đối tác",
              "Bước xử lý",
              "Assignee",
              "Trạng thái",
              "",
            ].map((header) => (
              <span
                key={header || "actions"}
                className="py-2.5 text-[13px] font-medium leading-4 text-text-secondary"
              >
                {header}
              </span>
            ))}
          </div>
          <div className="h-px bg-border-default" />
        </div>

        <div className="flex flex-col">
          {pageTickets.map((ticket) => (
            <TicketListRow
              key={ticket.id}
              ticket={ticket}
              selected={selectedIds.has(ticket.id)}
              onSelect={(checked) => handleToggleOne(ticket.id, checked)}
              highlighted={ticket.id === "ticket-35"}
            />
          ))}
        </div>

        <div className="h-px bg-border-default" />

        <footer className="flex flex-wrap items-center justify-end gap-2 px-3 py-3">
          <span className="text-[15px] leading-6 text-text-secondary">
            {totalCount === 0
              ? "0 kết quả"
              : `${pageStart}-${pageEnd} trên tổng ${totalCount} kết quả`}
          </span>
          <button
            type="button"
            aria-label="Trang trước"
            disabled={currentPage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="flex items-center justify-center rounded bg-ghost-hover p-1.5 text-text-primary transition-colors hover:bg-ghost-hover/80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeftIcon />
          </button>
          <button
            type="button"
            aria-label="Trang sau"
            disabled={currentPage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="flex items-center justify-center rounded bg-ghost-hover p-1.5 text-text-primary transition-colors hover:bg-ghost-hover/80 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronRightIcon />
          </button>
          <FilterDropdown
            label="Số dòng mỗi trang"
            value={String(pageSize)}
            onChange={(value) => {
              const nextSize = Number(value) as TicketListPageSize;
              if (!TICKET_LIST_PAGE_SIZE_OPTIONS.includes(nextSize)) {
                throw new Error(`Invalid page size: ${value}`);
              }
              setPageSize(nextSize);
              setPage(1);
            }}
            options={TICKET_LIST_PAGE_SIZE_OPTIONS.map((size) => ({
              value: String(size),
              label: `${size}/ trang`,
            }))}
            className="rounded bg-ghost-hover"
          />
        </footer>
      </section>
    </div>
  );
}
