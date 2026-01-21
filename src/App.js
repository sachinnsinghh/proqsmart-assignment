import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import TablePage from "./pages/TablePage";
export default function App() {
    return (_jsx(BrowserRouter, { children: _jsxs(Routes, { children: [_jsx(Route, { path: "/", element: _jsx(UploadPage, {}) }), _jsx(Route, { path: "/table", element: _jsx(TablePage, {}) })] }) }));
}
