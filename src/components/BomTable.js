import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo } from "react";
import { useTableState } from "../hooks/useTableState";
import { sortRows } from "../utils/sort";
import TableHeader from "./TableHeader";
import TableRow from "./TableRow";
import ColumnControls from "./ColumnControls";
const BASE_COLUMNS = [
    { key: "itemCode", label: "Item Code" },
    { key: "material", label: "Material" },
    { key: "quantity", label: "Quantity" },
    { key: "estimatedRate", label: "Estimated Rate" },
];
export default function BomTable({ rows, supplierHeaders }) {
    const tableState = useTableState();
    const supplierColumns = useMemo(() => {
        return supplierHeaders.map((h) => ({
            key: `supplier:${h}`,
            label: h,
        }));
    }, [supplierHeaders]);
    const allColumns = [...BASE_COLUMNS, ...supplierColumns];
    const visibleColumns = allColumns.filter((c) => !tableState.hiddenColumns.has(c.key));
    const processedRows = useMemo(() => {
        return sortRows(rows, tableState.sortConfig);
    }, [rows, tableState.sortConfig]);
    return (_jsxs("div", { style: { overflowX: "auto" }, children: [_jsx(ColumnControls, { columns: allColumns, hiddenColumns: tableState.hiddenColumns, toggleColumnHidden: tableState.toggleColumnHidden, freezeUntilCol: tableState.freezeUntilCol, setFreezeUntilCol: tableState.setFreezeUntilCol }), _jsxs("table", { style: { borderCollapse: "collapse", minWidth: 900 }, children: [_jsx(TableHeader, { columns: visibleColumns, tableState: tableState }), _jsx("tbody", { children: processedRows.map((row, idx) => {
                            const validRates = Object.values(row.supplierRates).filter((v) => typeof v === "number");
                            const min = validRates.length > 0 ? Math.min(...validRates) : 0;
                            const max = validRates.length > 0 ? Math.max(...validRates) : 0;
                            return (_jsx(TableRow, { row: row, columns: visibleColumns, min: min, max: max, freezeUntilCol: tableState.freezeUntilCol }, idx));
                        }) })] })] }));
}
