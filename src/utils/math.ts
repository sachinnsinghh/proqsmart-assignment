export function getPercentDiff(
  value: number,
  base: number
): number {
  if (!Number.isFinite(value) || !Number.isFinite(base) || base === 0) {
    return 0;
  }
  return ((value - base) / base) * 100;
}
