import type { ReactNode } from "react";
import { Sidebar } from "./Sidebar";

export interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen bg-background-page">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col px-9 py-6">{children}</main>
    </div>
  );
}
