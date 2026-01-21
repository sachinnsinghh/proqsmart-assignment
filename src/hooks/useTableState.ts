import { useState } from "react";

export type SortDirection = "asc" | "desc" | null;

export type SortConfig = {
  key: string | null;
  direction: SortDirection;
};

export function useTableState() {
  const [hiddenColumns, setHiddenColumns] = useState<Set<string>>(
    () => new Set()
  );

  const [sortConfig, setSortConfig] = useState<SortConfig>({
    key: null,
    direction: null,
  });

  const [freezeUntilCol, setFreezeUntilCol] = useState<number | null>(null);

  const toggleColumnHidden = (key: string): void => {
    setHiddenColumns((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const toggleSort = (key: string): void => {
    setSortConfig((prev) => {
      if (prev.key !== key) {
        return { key, direction: "asc" };
      }
      if (prev.direction === "asc") {
        return { key, direction: "desc" };
      }
      return { key: null, direction: null };
    });
  };

  return {
    hiddenColumns,
    toggleColumnHidden,
    sortConfig,
    toggleSort,
    freezeUntilCol,
    setFreezeUntilCol,
  };
}
