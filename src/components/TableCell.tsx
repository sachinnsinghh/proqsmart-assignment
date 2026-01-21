import { CSSProperties } from "react";
import { getHeatColor } from "../utils/heatmap";
import { getPercentDiff } from "../utils/math";
import { SupplierRate } from "../types/bom";

type Props = {
  value: string | number | SupplierRate;
  isSupplier: boolean;
  min: number;
  max: number;
  estimatedRate: number;
  style?: CSSProperties;
};

export default function TableCell({
  value,
  isSupplier,
  min,
  max,
  estimatedRate,
  style,
}: Props) {
  let background = "transparent";
  let percentDiff: number | null = null;

  if (isSupplier && typeof value === "number") {
    background = getHeatColor(value, min, max);
    percentDiff = getPercentDiff(value, estimatedRate);
  }

  return (
    <td
      title={
        percentDiff !== null
          ? `Diff vs estimated: ${percentDiff.toFixed(2)}%`
          : undefined
      }
      style={{
        border: "1px solid #ddd",
        padding: 8,
        minWidth: 160,
        background,
        ...style,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span>{value ?? "—"}</span>

        {percentDiff !== null && (
          <span
            style={{
              fontSize: 11,
              color: percentDiff >= 0 ? "#fa1c1c" : "#1eda1e",
            }}
          >
            {percentDiff > 0 ? "+" : ""}
            {percentDiff.toFixed(1)}%
          </span>
        )}
      </div>
    </td>
  );
}
