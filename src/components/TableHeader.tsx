import { SortConfig } from "../hooks/useTableState";
import { ColumnDef } from "./BomTable";
import { getStickyLeft } from "../utils/layout";

type Props = {
  columns: readonly ColumnDef[];
  tableState: {
    hiddenColumns: Set<string>;
    sortConfig: SortConfig;
    toggleSort: (key: string) => void;
    freezeUntilCol: number | null;
  };
};

export default function TableHeader({
  columns,
  tableState,
}: Props) {
  return (
    <thead
      style={{
        position: "sticky",
        top: 0,
        zIndex: 5,
        background: "#f0f0f0",
      }}
    >
      <tr>
        {columns.map((col, index) => {
          const isSorted = tableState.sortConfig.key === col.key;
          const dir = tableState.sortConfig.direction;

          const stickyStyle =
            tableState.freezeUntilCol !== null &&
            index <= tableState.freezeUntilCol
              ? {
                  position: "sticky" as const,
                  left: getStickyLeft(index),
                  background: "#f8f8f8",
                  zIndex: 6,
                }
              : undefined;

          return (
            <th
              key={col.key}
              style={{
                border: "1px solid #ccc",
                padding: 8,
                cursor: "pointer",
                ...stickyStyle,
              }}
              onClick={() => tableState.toggleSort(col.key)}
              title="Click to sort"
            >
              {col.label}
              {isSorted && (dir === "asc" ? " ▲" : " ▼")}
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
