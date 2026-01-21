import { useState } from "react";
export function useTableState() {
    const [hiddenColumns, setHiddenColumns] = useState(() => new Set());
    const [sortConfig, setSortConfig] = useState({
        key: null,
        direction: null,
    });
    const [freezeUntilCol, setFreezeUntilCol] = useState(null);
    const toggleColumnHidden = (key) => {
        setHiddenColumns((prev) => {
            const next = new Set(prev);
            if (next.has(key))
                next.delete(key);
            else
                next.add(key);
            return next;
        });
    };
    const toggleSort = (key) => {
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
