export function sortRows(rows, config) {
    const sortKey = config.key;
    const sortDir = config.direction;
    if (!sortKey || !sortDir)
        return [...rows];
    const sorted = [...rows].sort((a, b) => {
        let aVal = null;
        let bVal = null;
        if (sortKey.startsWith("supplier:")) {
            const header = sortKey.slice("supplier:".length);
            aVal = a.supplierRates[header] ?? null;
            bVal = b.supplierRates[header] ?? null;
        }
        else {
            const key = sortKey;
            aVal = a[key];
            bVal = b[key];
        }
        if (aVal == null && bVal == null)
            return 0;
        if (aVal == null)
            return 1;
        if (bVal == null)
            return -1;
        if (typeof aVal === "number" && typeof bVal === "number") {
            return aVal - bVal;
        }
        return String(aVal).localeCompare(String(bVal));
    });
    return sortDir === "asc" ? sorted : sorted.reverse();
}
