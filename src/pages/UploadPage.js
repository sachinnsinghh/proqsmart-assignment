import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
import FileUpload from "../components/FileUpload";
export default function UploadPage() {
    const navigate = useNavigate();
    const handleParsed = (data, headers) => {
        navigate("/table", { state: { rows: data, supplierHeaders: headers } });
    };
    return (_jsx("div", { className: "min-h-dvh bg-slate-50 text-slate-900", children: _jsxs("div", { className: "mx-auto w-full max-w-4xl px-6 py-10", children: [_jsxs("div", { className: "mb-6", children: [_jsx("h1", { className: "text-2xl font-semibold tracking-tight", children: "BOM CSV Upload" }), _jsx("p", { className: "mt-1 text-sm text-slate-600", children: "Upload a BOM CSV to compare supplier rates and spot variance." })] }), _jsx("div", { className: "rounded-xl border border-slate-200 bg-white p-6 shadow-sm", children: _jsx(FileUpload, { onParsed: handleParsed }) })] }) }));
}
