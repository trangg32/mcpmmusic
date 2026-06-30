"use client";

import type { TicketDetail } from "@/components/ticket/types";

const createdTickets = new Map<string, TicketDetail>();

export function registerCreatedTicket(ticket: TicketDetail): void {
  createdTickets.set(ticket.id, ticket);
}

export function getCreatedTicket(id: string): TicketDetail | undefined {
  return createdTickets.get(id);
}

export function updateCreatedTicket(
  id: string,
  patch: Partial<
    Pick<TicketDetail, "status" | "processingSteps" | "assignee" | "assets" | "contracts">
  >,
  initial?: TicketDetail,
): void {
  const existing = createdTickets.get(id) ?? initial;
  if (!existing) {
    return;
  }

  createdTickets.set(id, { ...existing, ...patch });
}
