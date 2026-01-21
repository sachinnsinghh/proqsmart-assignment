import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useLocation, Navigate } from "react-router-dom";
import BomTable from "../components/BomTable";
export default function TablePage() {
    const location = useLocation();
    const { rows, supplierHeaders } = location.state ?? { rows: undefined, supplierHeaders: undefined };
    if (!rows || !supplierHeaders)
        return _jsx(Navigate, { to: "/", replace: true });
    return (_jsx("div", { className: "min-h-dvh bg-slate-50 text-slate-900", children: _jsxs("div", { className: "mx-auto w-full max-w-[1200px] px-6 py-10", children: [_jsxs("div", { className: "mb-6 flex flex-col gap-1", children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight", children: "BOM Comparison" }), _jsx("p", { className: "text-sm text-slate-600", children: "Sort columns, hide fields, and freeze key identifiers while you scroll." })] }), _jsx("div", { className: "rounded-xl border border-slate-200 bg-white p-4 shadow-sm", children: _jsx(BomTable, { rows: rows, supplierHeaders: supplierHeaders }) })] }) }));
}
