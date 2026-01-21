import { useState } from "react";
import { parseBomCsv } from "../utils/csv";
import { BomRow } from "../types/bom";

type Props = {
  onParsed: (rows: BomRow[], supplierHeaders: string[]) => void;
};

export default function FileUpload({ onParsed }: Props) {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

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

  return (
    <div>
      <label htmlFor="file-upload">Upload BOM CSV File:</label>
      <input
        id="file-upload"
        type="file"
        accept=".csv"
        onChange={handleFileChange}
        title="Upload a CSV file"
        className="border border-gray-300 rounded-md p-1 ml-2"
      />
      {loading && <p>Parsing CSV...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
