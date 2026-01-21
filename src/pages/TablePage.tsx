import { useLocation, Navigate } from "react-router-dom";
import BomTable from "../components/BomTable";
import { BomRow } from "../types/bom";

export default function TablePage() {
  const location = useLocation();
  const { rows, supplierHeaders } = (location.state as {
    rows?: BomRow[];
    supplierHeaders?: string[];
  }) ?? { rows: undefined, supplierHeaders: undefined };

  if (!rows || !supplierHeaders) return <Navigate to="/" replace />;

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-[1200px] px-6 py-10">
        <div className="mb-6 flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            BOM Comparison
          </h1>
          <p className="text-sm text-slate-600">
            Sort columns, hide fields, and freeze key identifiers while you
            scroll.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <BomTable rows={rows} supplierHeaders={supplierHeaders} />
        </div>
      </div>
    </div>
  );
}
