import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { getStickyLeft } from "../utils/layout";
export default function TableHeader({ columns, tableState, }) {
    return (_jsx("thead", { style: {
            position: "sticky",
            top: 0,
            zIndex: 5,
            background: "#f0f0f0",
        }, children: _jsx("tr", { children: columns.map((col, index) => {
                const isSorted = tableState.sortConfig.key === col.key;
                const dir = tableState.sortConfig.direction;
                const stickyStyle = tableState.freezeUntilCol !== null &&
                    index <= tableState.freezeUntilCol
                    ? {
                        position: "sticky",
                        left: getStickyLeft(index),
                        background: "#f8f8f8",
                        zIndex: 6,
                    }
                    : undefined;
                return (_jsxs("th", { style: {
                        border: "1px solid #ccc",
                        padding: 8,
                        cursor: "pointer",
                        ...stickyStyle,
                    }, onClick: () => tableState.toggleSort(col.key), title: "Click to sort", children: [col.label, isSorted && (dir === "asc" ? " ▲" : " ▼")] }, col.key));
            }) }) }));
}
