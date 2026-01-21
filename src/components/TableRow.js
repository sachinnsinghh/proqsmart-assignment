import { jsx as _jsx } from "react/jsx-runtime";
import TableCell from "./TableCell";
import { getStickyLeft } from "../utils/layout";
export default function TableRow({ row, columns, min, max, freezeUntilCol, }) {
    return (_jsx("tr", { children: columns.map((col, index) => {
            let value;
            let isSupplier = false;
            if (col.key.startsWith("supplier:")) {
                const header = col.key.slice("supplier:".length);
                value = row.supplierRates[header] ?? null;
                isSupplier = true;
            }
            else {
                const key = col.key;
                value = row[key];
            }
            const stickyStyle = freezeUntilCol !== null && index <= freezeUntilCol
                ? {
                    position: "sticky",
                    left: getStickyLeft(index),
                    background: "#fff",
                    zIndex: 1,
                }
                : undefined;
            return (_jsx(TableCell, { value: value, isSupplier: isSupplier, min: min, max: max, estimatedRate: row.estimatedRate, style: stickyStyle }, col.key));
        }) }));
}
