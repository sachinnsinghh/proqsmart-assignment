import { ColumnDef } from "./BomTable";

type Props = {
  columns: readonly ColumnDef[];
  hiddenColumns: ReadonlySet<string>;
  toggleColumnHidden: (key: string) => void;
  freezeUntilCol: number | null;
  setFreezeUntilCol: (n: number | null) => void;
};

export default function ColumnControls({
  columns,
  hiddenColumns,
  toggleColumnHidden,
  freezeUntilCol,
  setFreezeUntilCol,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        alignItems: "center",
        marginBottom: 12,
        flexWrap: "wrap",
      }}
    >
      <div>
        <strong>Columns:</strong>
        {columns.map((col) => (
          <label key={col.key} style={{ marginLeft: 8 }}>
            <input
              type="checkbox"
              checked={!hiddenColumns.has(col.key)}
              onChange={() => toggleColumnHidden(col.key)}
            />{" "}
            {col.label}
          </label>
        ))}
      </div>

      <div>
        <strong>Freeze until:</strong>{" "}
        <select
          aria-label="Freeze columns until"
          value={freezeUntilCol ?? ""}
          onChange={(e) =>
            setFreezeUntilCol(
              e.target.value === "" ? null : Number(e.target.value)
            )
          }
          className="border border-gray-300 rounded-md p-1"
        >
          <option value="">None</option>
          {columns.map((col, idx) => (
            <option key={col.key} value={idx}>
              {col.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
