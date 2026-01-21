import { BomRow, SupplierRate } from "../types/bom";
import TableCell from "./TableCell";
import { ColumnDef } from "./BomTable";
import { getStickyLeft } from "../utils/layout";

type Props = {
  row: BomRow;
  columns: readonly ColumnDef[];
  min: number;
  max: number;
  freezeUntilCol: number | null;
};

export default function TableRow({
  row,
  columns,
  min,
  max,
  freezeUntilCol,
}: Props) {
  return (
    <tr>
      {columns.map((col, index) => {
        let value: string | number | SupplierRate;
        let isSupplier = false;

        if (col.key.startsWith("supplier:")) {
          const header = col.key.slice("supplier:".length);
          value = row.supplierRates[header] ?? null;
          isSupplier = true;
        } else {
          const key = col.key as keyof BomRow;
          value = row[key] as string | number | SupplierRate;
        }

        const stickyStyle =
          freezeUntilCol !== null && index <= freezeUntilCol
            ? {
                position: "sticky" as const,
                left: getStickyLeft(index),
                background: "#fff",
                zIndex: 1,
              }
            : undefined;

        return (
          <TableCell
            key={col.key}
            value={value}
            isSupplier={isSupplier}
            min={min}
            max={max}
            estimatedRate={row.estimatedRate}
            style={stickyStyle}
          />
        );
      })}
    </tr>
  );
}
