import type { AssetCatalogItem } from "./types";

function normalizeQuery(query: string): string {
  return query.trim().toLowerCase();
}

function matchesAsset(asset: AssetCatalogItem, query: string): boolean {
  const haystack = [
    asset.title,
    asset.assetCode,
    asset.partner,
    asset.artists,
    asset.metadata.trackTitle,
    asset.metadata.singleCode,
    asset.metadata.upc,
    asset.metadata.label,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function searchAvailableAssets(
  catalog: AssetCatalogItem[],
  query: string,
  selectedIds: readonly string[],
): AssetCatalogItem[] {
  const selectedSet = new Set(selectedIds);
  const available = catalog.filter((asset) => !selectedSet.has(asset.id));

  const normalized = normalizeQuery(query);
  if (!normalized) {
    return available;
  }

  return available.filter((asset) => matchesAsset(asset, normalized));
}
