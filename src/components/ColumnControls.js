import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function ColumnControls({ columns, hiddenColumns, toggleColumnHidden, freezeUntilCol, setFreezeUntilCol, }) {
    return (_jsxs("div", { style: {
            display: "flex",
            gap: 16,
            alignItems: "center",
            marginBottom: 12,
            flexWrap: "wrap",
        }, children: [_jsxs("div", { children: [_jsx("strong", { children: "Columns:" }), columns.map((col) => (_jsxs("label", { style: { marginLeft: 8 }, children: [_jsx("input", { type: "checkbox", checked: !hiddenColumns.has(col.key), onChange: () => toggleColumnHidden(col.key) }), " ", col.label] }, col.key)))] }), _jsxs("div", { children: [_jsx("strong", { children: "Freeze until:" }), " ", _jsxs("select", { "aria-label": "Freeze columns until", value: freezeUntilCol ?? "", onChange: (e) => setFreezeUntilCol(e.target.value === "" ? null : Number(e.target.value)), className: "border border-gray-300 rounded-md p-1", children: [_jsx("option", { value: "", children: "None" }), columns.map((col, idx) => (_jsx("option", { value: idx, children: col.label }, col.key)))] })] })] }));
}
