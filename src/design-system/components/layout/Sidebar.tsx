"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/design-system/utils/cn";

interface NavItem {
  label: string;
  href?: string;
  icon: React.ReactNode;
  children?: { label: string; href: string }[];
}

function BellIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 5.5a4 4 0 0 0-4 4v2.5l-1.5 2.5h11L16 12V9.5a4 4 0 0 0-4-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10 17.5a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function PartnerIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3l7 4v6c0 4-3 7-7 8-4-1-7-4-7-8V7l7-4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M9.5 12.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function TicketIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="4" width="14" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function MusicIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 18V7l8-2v11"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="15" cy="16" r="2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function ContractIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 4h10v16H7z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M10 8h6M10 12h6M10 16h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChevronIcon({ open }: { open?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={cn("transition-transform", open && "rotate-180")}
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const NAV_ITEMS: NavItem[] = [
  { label: "Thông báo", icon: <BellIcon /> },
  {
    label: "Partner",
    icon: <PartnerIcon />,
    children: [],
  },
  {
    label: "Ticket",
    icon: <TicketIcon />,
    children: [{ label: "Danh sách ticket", href: "/tickets" }],
  },
  {
    label: "Music Track",
    icon: <MusicIcon />,
    children: [],
  },
  {
    label: "Hợp đồng",
    icon: <ContractIcon />,
    children: [],
  },
];

function MmusicLogo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex size-8 items-center justify-center rounded-lg bg-brand-sun-300">
        <span className="font-display text-sm font-bold text-text-heading">M</span>
      </div>
      <span className="font-display text-lg font-semibold tracking-tight text-text-heading">
        mmusic
      </span>
    </div>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-[236px] shrink-0 flex-col border-r border-border-sidebar bg-background-page">
      <div className="px-5 pt-5">
        <MmusicLogo />
      </div>

      <div className="mx-3 mt-6 flex items-center gap-2 rounded-lg px-1 py-0.5">
        <div className="size-11 shrink-0 overflow-hidden rounded-full bg-border-divider">
          <div className="flex size-full items-center justify-center bg-brand-sun-light text-sm font-semibold text-text-heading">
            NQ
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold leading-6 text-text-primary">
            Nguyễn Quốc Trung
          </p>
          <p className="text-[15px] leading-6 text-text-secondary">Admin</p>
        </div>
        <ChevronIcon />
      </div>

      <nav className="mt-4 flex flex-col gap-2 px-3">
        {NAV_ITEMS.map((item, index) => {
          const isTicketSection = item.label === "Ticket";
          const hasChildren = item.children && item.children.length > 0;

          return (
            <div key={item.label}>
              {index === 1 ? <div className="my-1 h-px bg-border-sidebar" /> : null}
              <div
                className={cn(
                  "flex items-center gap-3 rounded p-2",
                  isTicketSection ? "text-text-primary" : "text-text-secondary",
                )}
              >
                <span className="shrink-0">{item.icon}</span>
                <span className="flex-1 truncate text-[15px] font-medium leading-6">
                  {item.label}
                </span>
                {hasChildren || item.children ? <ChevronIcon open={isTicketSection} /> : null}
              </div>
              {hasChildren
                ? item.children!.map((child) => {
                    const active =
                      pathname === child.href ||
                      pathname.startsWith(`${child.href}/`);
                    return (
                      <Link
                        key={child.href}
                        href={child.href}
                        className={cn(
                          "ml-9 flex items-center rounded p-2 text-[15px] font-medium leading-6",
                          active
                            ? "bg-background-card text-text-primary"
                            : "text-text-secondary hover:text-text-primary",
                        )}
                      >
                        {child.label}
                      </Link>
                    );
                  })
                : null}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}
