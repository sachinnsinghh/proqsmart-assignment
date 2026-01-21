import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { parseBomCsv } from "../utils/csv";
export default function FileUpload({ onParsed }) {
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);
    const handleFileChange = async (e) => {
        const file = e.target.files?.[0];
        if (!file)
            return;
        setLoading(true);
        const result = await parseBomCsv(file);
        setLoading(false);
        if (!result.success) {
            setError(result.error);
            return;
        }
        setError(null);
        onParsed(result.rows, result.supplierHeaders);
    };
    return (_jsxs("div", { children: [_jsx("label", { htmlFor: "file-upload", children: "Upload BOM CSV File:" }), _jsx("input", { id: "file-upload", type: "file", accept: ".csv", onChange: handleFileChange, title: "Upload a CSV file", className: "border border-gray-300 rounded-md p-1 ml-2" }), loading && _jsx("p", { children: "Parsing CSV..." }), error && _jsx("p", { style: { color: "red" }, children: error })] }));
}
