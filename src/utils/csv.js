import Papa from "papaparse";
const REQUIRED_HEADERS = [
    "Item Code",
    "Material",
    "Quantity",
    "Estimated Rate",
];
export function parseBomCsv(file) {
    return new Promise((resolve) => {
        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const headers = results.meta.fields ?? [];
                for (const h of REQUIRED_HEADERS) {
                    if (!headers.includes(h)) {
                        resolve({
                            success: false,
                            error: `Missing required header: ${h}`,
                        });
                        return;
                    }
                }
                const supplierHeaders = headers.filter((h) => typeof h === "string" &&
                    !REQUIRED_HEADERS.includes(h));
                if (supplierHeaders.length === 0) {
                    resolve({
                        success: false,
                        error: "No supplier columns found. Add one or more supplier rate columns after the required headers.",
                    });
                    return;
                }
                try {
                    const rows = results.data.map((row, index) => {
                        const supplierRates = Object.fromEntries(supplierHeaders.map((header) => {
                            const raw = row[header];
                            if (raw == null || raw.trim() === "")
                                return [header, null];
                            const n = Number(raw);
                            return [header, Number.isNaN(n) ? null : n];
                        }));
                        const quantity = Number(row["Quantity"]);
                        const estimatedRate = Number(row["Estimated Rate"]);
                        if (Number.isNaN(quantity)) {
                            throw new Error(`Invalid Quantity at row ${index + 2}`);
                        }
                        if (Number.isNaN(estimatedRate)) {
                            throw new Error(`Invalid Estimated Rate at row ${index + 2}`);
                        }
                        return {
                            itemCode: row["Item Code"] ?? "",
                            material: row["Material"] ?? "",
                            quantity,
                            estimatedRate,
                            supplierRates,
                        };
                    });
                    resolve({ success: true, rows, supplierHeaders });
                }
                catch (err) {
                    const message = err instanceof Error ? err.message : "Failed to parse CSV";
                    resolve({ success: false, error: message });
                }
            },
        });
    });
}
