import { AppLayout } from "@/design-system/components/layout/AppLayout";
import { TicketDetailRouteClient } from "@/components/ticket/TicketDetailRouteClient";
import { getMockTicketDetail } from "@/components/ticket/ticket-details-mock-data";

interface TicketDetailRouteProps {
  params: Promise<{ id: string }>;
}

export default async function TicketDetailRoute({ params }: TicketDetailRouteProps) {
  const { id } = await params;
  const ticket = getMockTicketDetail(id);

  return (
    <AppLayout>
      <TicketDetailRouteClient id={id} mockTicket={ticket} />
    </AppLayout>
  );
}
