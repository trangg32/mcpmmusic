"use client";

import { notFound } from "next/navigation";
import { getCreatedTicket } from "@/components/ticket/created-tickets-store";
import { TicketDetailsPage } from "@/components/ticket/TicketDetailsPage";
import type { TicketDetail } from "@/components/ticket/types";

export interface TicketDetailRouteClientProps {
  id: string;
  mockTicket?: TicketDetail;
}

export function TicketDetailRouteClient({
  id,
  mockTicket,
}: TicketDetailRouteClientProps) {
  const ticket = getCreatedTicket(id) ?? mockTicket;

  if (!ticket) {
    notFound();
  }

  return <TicketDetailsPage ticket={ticket} />;
}
