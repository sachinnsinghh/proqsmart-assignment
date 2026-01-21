import { useMemo } from "react";
import { BomRow } from "../types/bom";
import { useTableState } from "../hooks/useTableState";
import { sortRows } from "../utils/sort";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import ColumnControls from "./ColumnControls";

export type ColumnDef = {
  key: string;
  label: string;
};

const BASE_COLUMNS: readonly ColumnDef[] = [
  { key: "itemCode", label: "Item Code" },
  { key: "material", label: "Material" },
  { key: "quantity", label: "Quantity" },
  { key: "estimatedRate", label: "Estimated Rate" },
];

type Props = {
  rows: readonly BomRow[];
  supplierHeaders: readonly string[];
};

export default function BomTable({ rows, supplierHeaders }: Props) {
  const tableState = useTableState();

  const supplierColumns: ColumnDef[] = useMemo(() => {
    return supplierHeaders.map((h) => ({
      key: `supplier:${h}`,
      label: h,
    }));
  }, [supplierHeaders]);

  const allColumns: ColumnDef[] = [...BASE_COLUMNS, ...supplierColumns];

  const visibleColumns = allColumns.filter(
    (c) => !tableState.hiddenColumns.has(c.key)
  );

  const processedRows = useMemo(() => {
    return sortRows(rows, tableState.sortConfig);
  }, [rows, tableState.sortConfig]);

  return (
    <div style={{ overflowX: "auto" }}>
      <ColumnControls
        columns={allColumns}
        hiddenColumns={tableState.hiddenColumns}
        toggleColumnHidden={tableState.toggleColumnHidden}
        freezeUntilCol={tableState.freezeUntilCol}
        setFreezeUntilCol={tableState.setFreezeUntilCol}
      />

      <table style={{ borderCollapse: "collapse", minWidth: 900 }}>
        <TableHeader
          columns={visibleColumns}
          tableState={tableState}
        />

        <tbody>
          {processedRows.map((row, idx) => {
            const validRates = Object.values(row.supplierRates).filter(
              (v): v is number => typeof v === "number"
            );

            const min =
              validRates.length > 0 ? Math.min(...validRates) : 0;
            const max =
              validRates.length > 0 ? Math.max(...validRates) : 0;

            return (
              <TableRow
                key={idx}
                row={row}
                columns={visibleColumns}
                min={min}
                max={max}
                freezeUntilCol={tableState.freezeUntilCol}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
