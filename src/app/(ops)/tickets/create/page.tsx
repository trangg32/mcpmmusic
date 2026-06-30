import { AppLayout } from "@/design-system/components/layout/AppLayout";
import { TicketCreatePage } from "@/components/ticket/TicketCreatePage";

export default function TicketCreateRoute() {
  return (
    <AppLayout>
      <TicketCreatePage />
    </AppLayout>
  );
}
