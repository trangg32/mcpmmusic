"use client";

import { useState } from "react";
import { Badge } from "@/design-system/components/ui/Badge";
import { Button } from "@/design-system/components/ui/Button";
import { FieldGroup } from "@/design-system/components/ui/Field";
import { Tooltip } from "@/design-system/components/ui/Tooltip";
import { TICKET_EDIT_ASSET_TOOLTIP } from "@/design-system/constants/ticket";
import type { AssetMetadata, SelectedAsset } from "./types";

export interface AssetCardProps {
  asset: SelectedAsset;
  onDeselect?: (id: string) => void;
  onEdit?: (id: string) => void;
  defaultExpanded?: boolean;
  readOnly?: boolean;
}

type MetadataRow = {
  left: { label: string; value: string };
  right: { label: string; value: string };
};

function buildMetadataRows(metadata: AssetMetadata): MetadataRow[] {
  return [
    {
      left: { label: "YouTube", value: metadata.youtube },
      right: { label: "Spotify", value: metadata.spotify },
    },
    {
      left: { label: "Track title", value: metadata.trackTitle },
      right: { label: "Single Code", value: metadata.singleCode },
    },
    {
      left: { label: "UPC", value: metadata.upc },
      right: { label: "Producer", value: metadata.producer },
    },
    {
      left: { label: "Composer", value: metadata.composer },
      right: { label: "Explicit", value: metadata.explicit },
    },
    {
      left: { label: "Type of audio", value: metadata.typeOfAudio },
      right: { label: "Type of video", value: metadata.typeOfVideo },
    },
    {
      left: { label: "Release date", value: metadata.releaseDate },
      right: {
        label: "Original release date",
        value: metadata.originalReleaseDate,
      },
    },
    {
      left: { label: "Label", value: metadata.label },
      right: { label: "DPSs distribution", value: metadata.dpssDistribution },
    },
    {
      left: { label: "Submission status", value: metadata.submissionStatus },
      right: { label: "YouTube SR & AT", value: metadata.youtubeSrAt },
    },
    {
      left: { label: "Takedown date", value: metadata.takedownDate },
      right: { label: "Expiry date", value: metadata.expiryDate },
    },
    {
      left: { label: "Copyright", value: metadata.copyright },
      right: {
        label: "Phonographic rights",
        value: metadata.phonographicRights,
      },
    },
  ];
}

export function AssetCard({
  asset,
  onDeselect,
  onEdit,
  defaultExpanded = false,
  readOnly = false,
}: AssetCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const metadataRows = buildMetadataRows(asset.metadata);

  return (
    <article className="flex overflow-hidden rounded-[10px] border border-border-card bg-background-card shadow-[0px_1px_4px_0px_rgba(15,23,41,0.05)]">
      <div className="w-[3px] shrink-0 self-stretch rounded-[2px] bg-brand-sun-300" />

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-4 px-4 py-3">
          <div className="flex min-w-0 flex-1 items-start gap-2.5">
            <Badge variant="index">{asset.index}</Badge>
            <h3 className="min-w-0 flex-1 text-[15px] font-semibold leading-6 text-text-link">
              {asset.title}
            </h3>
          </div>
          {!readOnly ? (
            <div className="flex shrink-0 items-center gap-3">
              <Tooltip content={TICKET_EDIT_ASSET_TOOLTIP}>
                <Button
                  variant="subdued"
                  className="px-2.5 py-1.5 text-[15px]"
                  onClick={() => onEdit?.(asset.id)}
                >
                  Chỉnh sửa tài sản
                </Button>
              </Tooltip>
              <div className="h-5 w-px bg-border-separator" />
              <Button
                variant="ghost"
                className="px-0 py-1.5 text-[15px] text-text-danger hover:bg-transparent"
                onClick={() => onDeselect?.(asset.id)}
              >
                Bỏ chọn
              </Button>
            </div>
          ) : null}
        </div>

        <div className="h-px bg-border-divider" />

        <div className="flex flex-col gap-0 px-4 py-3.5">
          <div className="flex gap-8">
            <FieldGroup label="Mã tài sản" value={asset.assetCode} />
            <FieldGroup label="Đối tác" value={asset.partner} />
            <FieldGroup label="Artists" value={asset.artists} />
          </div>
        </div>

        <div className="h-px bg-border-divider" />

        <div className="px-4 pb-4 pt-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-4 w-[3px] rounded-[2px] bg-brand-sun-300" />
              <span className="text-[15px] font-semibold leading-6 text-text-metadata">
                Metadata
              </span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="text-[15px] font-medium leading-6 text-text-link"
            >
              {expanded ? "Thu gọn ▲" : "Xem thêm ▼"}
            </button>
          </div>

          {expanded ? (
            <div className="mt-3 flex flex-col gap-4">
              {metadataRows.map((row) => (
                <div key={row.left.label} className="flex gap-8">
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[13px] font-medium leading-4 text-text-label-muted">
                      {row.left.label}
                    </span>
                    <span className="text-[15px] leading-6 text-text-body">
                      {row.left.value}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[13px] font-medium leading-4 text-text-label-muted">
                      {row.right.label}
                    </span>
                    <span className="text-[15px] leading-6 text-text-body">
                      {row.right.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
