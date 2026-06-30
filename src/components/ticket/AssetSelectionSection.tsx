"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Card } from "@/design-system/components/ui/Card";
import { SearchInput } from "@/design-system/components/ui/SearchInput";
import { searchAvailableAssets } from "./asset-search";
import { AssetCard } from "./AssetCard";
import { AssetSearchResults } from "./AssetSearchResults";
import { MOCK_ASSET_CATALOG } from "./mock-data";
import type { AssetCatalogItem, SelectedAsset } from "./types";

export interface AssetSelectionSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  assets: SelectedAsset[];
  selectedIds: string[];
  onSelect: (asset: AssetCatalogItem) => void;
  onDeselect: (id: string) => void;
  onEdit?: (id: string) => void;
}

export function AssetSelectionSection({
  searchQuery,
  onSearchChange,
  assets,
  selectedIds,
  onSelect,
  onDeselect,
  onEdit,
}: AssetSelectionSectionProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const searchResults = useMemo(
    () => searchAvailableAssets(MOCK_ASSET_CATALOG, searchQuery, selectedIds),
    [searchQuery, selectedIds],
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (asset: AssetCatalogItem) => {
    onSelect(asset);
    onSearchChange("");
    setIsDropdownOpen(true);
  };

  const openDropdown = () => {
    setIsDropdownOpen(true);
  };

  return (
    <Card title="Chọn tài sản">
      <div ref={containerRef} className="relative">
        <SearchInput
          placeholder="Tìm và chọn tài sản (có thể chọn nhiều)"
          value={searchQuery}
          onChange={onSearchChange}
          onFocus={openDropdown}
        />
        <AssetSearchResults
          open={isDropdownOpen}
          results={searchResults}
          onSelect={handleSelect}
        />
      </div>

      {assets.length > 0 ? (
        <div className="flex flex-col gap-3 rounded-md bg-background-asset-list p-3">
          {assets.map((asset, index) => (
            <AssetCard
              key={asset.id}
              asset={{ ...asset, index: index + 1 }}
              onDeselect={onDeselect}
              onEdit={onEdit}
            />
          ))}
        </div>
      ) : (
        <p className="text-[15px] leading-6 text-text-secondary">
          Chưa có tài sản nào được chọn. Nhấn vào ô tìm kiếm để chọn tài sản.
        </p>
      )}
    </Card>
  );
}
