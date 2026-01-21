function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function interpolateGreenToRed(t: number): string {
  const clamped = Math.min(1, Math.max(0, t));
  const r = Math.round(lerp(60, 200, clamped));
  const g = Math.round(lerp(180, 60, clamped));
  const b = 80;
  return `rgb(${r}, ${g}, ${b})`;
}

export function getHeatColor(
  value: number,
  min: number,
  max: number
): string {
  if (!Number.isFinite(value) || !Number.isFinite(min) || !Number.isFinite(max)) {
    return "rgb(245,245,245)";
  }

  if (min === max) {
    return "rgb(212, 176, 11)";
  }

  const ratio = (value - min) / (max - min);
  return interpolateGreenToRed(ratio);
}
