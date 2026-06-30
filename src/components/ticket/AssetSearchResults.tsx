"use client";

import type { AssetCatalogItem } from "./types";

export interface AssetSearchResultsProps {
  open: boolean;
  results: AssetCatalogItem[];
  onSelect: (asset: AssetCatalogItem) => void;
}

export function AssetSearchResults({
  open,
  results,
  onSelect,
}: AssetSearchResultsProps) {
  if (!open) {
    return null;
  }

  if (results.length === 0) {
    return (
      <div className="absolute left-0 right-0 top-full z-20 mt-1 rounded-md border border-border-card bg-background-card p-3 shadow-[0px_4px_12px_0px_rgba(15,23,41,0.08)]">
        <p className="text-[15px] leading-6 text-text-secondary">
          Không còn tài sản nào để chọn.
        </p>
      </div>
    );
  }

  return (
    <ul
      className="absolute left-0 right-0 top-full z-20 mt-1 max-h-72 overflow-y-auto rounded-md border border-border-card bg-background-card py-1 shadow-[0px_4px_12px_0px_rgba(15,23,41,0.08)]"
      role="listbox"
      aria-label="Danh sách tài sản"
    >
      {results.map((asset) => (
        <li key={asset.id} role="option">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => onSelect(asset)}
            className="flex w-full items-start gap-3 px-3 py-2.5 text-left transition-colors hover:bg-background-asset-list"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold leading-6 text-text-link">
                {asset.title}
              </p>
              <p className="truncate text-[13px] leading-4 text-text-secondary">
                {asset.assetCode} · {asset.partner}
              </p>
              <p className="truncate text-[13px] leading-4 text-text-label">
                {asset.artists}
              </p>
            </div>
            <span className="shrink-0 rounded bg-brand-sun-300 px-2.5 py-1 text-[13px] font-medium leading-4 text-text-heading">
              Chọn
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
