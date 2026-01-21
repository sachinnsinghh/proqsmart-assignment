import { BomRow } from "../types/bom";
import { SortConfig } from "../hooks/useTableState";

export function sortRows(
  rows: readonly BomRow[],
  config: SortConfig
): BomRow[] {
  const sortKey = config.key;
  const sortDir = config.direction;
  if (!sortKey || !sortDir) return [...rows];

  const sorted = [...rows].sort((a, b) => {
    let aVal: string | number | null = null;
    let bVal: string | number | null = null;

    if (sortKey.startsWith("supplier:")) {
      const header = sortKey.slice("supplier:".length);
      aVal = a.supplierRates[header] ?? null;
      bVal = b.supplierRates[header] ?? null;
    } else {
      const key = sortKey as keyof BomRow;
      aVal = a[key] as string | number;
      bVal = b[key] as string | number;
    }

    if (aVal == null && bVal == null) return 0;
    if (aVal == null) return 1;
    if (bVal == null) return -1;

    if (typeof aVal === "number" && typeof bVal === "number") {
      return aVal - bVal;
    }

    return String(aVal).localeCompare(String(bVal));
  });

  return sortDir === "asc" ? sorted : sorted.reverse();
}
