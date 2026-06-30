"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/design-system/components/ui/Button";
import { PageHeader } from "@/design-system/components/layout/PageHeader";
import type { TicketPriority } from "@/design-system/constants/ticket";
import { AssetSelectionSection } from "@/components/ticket/AssetSelectionSection";
import { registerCreatedTicket } from "@/components/ticket/created-tickets-store";
import { RequestInfoSection } from "@/components/ticket/RequestInfoSection";
import { buildNewTicketDetail } from "@/components/ticket/ticket-details-mock-data";
import type { AssetCatalogItem, SelectedAsset } from "@/components/ticket/types";

export function TicketCreatePage() {
  const router = useRouter();
  const [priority, setPriority] = useState<TicketPriority | "">("HIGH");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAssets, setSelectedAssets] = useState<SelectedAsset[]>([]);

  const selectedIds = useMemo(
    () => selectedAssets.map((asset) => asset.id),
    [selectedAssets],
  );

  const handleSelect = (asset: AssetCatalogItem) => {
    setSelectedAssets((prev) => {
      if (prev.some((item) => item.id === asset.id)) {
        return prev;
      }
      return [...prev, { ...asset, index: prev.length + 1 }];
    });
  };

  const handleDeselect = (id: string) => {
    setSelectedAssets((prev) => prev.filter((asset) => asset.id !== id));
  };

  const handleCancel = () => {
    router.push("/tickets");
  };

  const handleSubmit = () => {
    if (!priority) {
      return;
    }
    if (selectedAssets.length === 0) {
      return;
    }
    // API integration: POST /api/tickets — pending backend
    const ticket = buildNewTicketDetail({
      priority,
      assets: selectedAssets,
    });
    registerCreatedTicket(ticket);
    router.push(`/tickets/${ticket.id}`);
  };

  const canSubmit = priority !== "" && selectedAssets.length > 0;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        backHref="/tickets"
        backLabel="Danh sách ticket"
        title="Tạo ticket"
      />

      <div className="flex flex-col gap-5">
        <RequestInfoSection
          priority={priority}
          onPriorityChange={setPriority}
        />

        <AssetSelectionSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          assets={selectedAssets}
          selectedIds={selectedIds}
          onSelect={handleSelect}
          onDeselect={handleDeselect}
        />

        <footer className="flex justify-end gap-3 pt-2">
          <Button variant="subdued" onClick={handleCancel}>
            Huỷ
          </Button>
          <Button onClick={handleSubmit} disabled={!canSubmit}>
            Tạo ticket
          </Button>
        </footer>
      </div>
    </div>
  );
}
