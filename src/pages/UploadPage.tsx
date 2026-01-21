import { useNavigate } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import { BomRow } from "../types/bom";

export default function UploadPage() {
  const navigate = useNavigate();

  const handleParsed = (data: BomRow[], headers: string[]) => {
    navigate("/table", { state: { rows: data, supplierHeaders: headers } });
  };

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <div className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold tracking-tight">
            BOM CSV Upload
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Upload a BOM CSV to compare supplier rates and spot variance.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <FileUpload onParsed={handleParsed} />
        </div>
      </div>
    </div>
  );
}
