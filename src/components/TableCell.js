import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { getHeatColor } from "../utils/heatmap";
import { getPercentDiff } from "../utils/math";
export default function TableCell({ value, isSupplier, min, max, estimatedRate, style, }) {
    let background = "transparent";
    let percentDiff = null;
    if (isSupplier && typeof value === "number") {
        background = getHeatColor(value, min, max);
        percentDiff = getPercentDiff(value, estimatedRate);
    }
    return (_jsx("td", { title: percentDiff !== null
            ? `Diff vs estimated: ${percentDiff.toFixed(2)}%`
            : undefined, style: {
            border: "1px solid #ddd",
            padding: 8,
            minWidth: 160,
            background,
            ...style,
        }, children: _jsxs("div", { style: { display: "flex", flexDirection: "column" }, children: [_jsx("span", { children: value ?? "—" }), percentDiff !== null && (_jsxs("span", { style: {
                        fontSize: 11,
                        color: percentDiff >= 0 ? "#fa1c1c" : "#1eda1e",
                    }, children: [percentDiff > 0 ? "+" : "", percentDiff.toFixed(1), "%"] }))] }) }));
}
