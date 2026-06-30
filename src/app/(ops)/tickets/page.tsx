import { AppLayout } from "@/design-system/components/layout/AppLayout";
import { TicketListPage } from "@/components/ticket/TicketListPage";

export default function TicketListRoute() {
  return (
    <AppLayout>
      <TicketListPage />
    </AppLayout>
  );
}
