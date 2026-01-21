export function getPercentDiff(value, base) {
    if (!Number.isFinite(value) || !Number.isFinite(base) || base === 0) {
        return 0;
    }
    return ((value - base) / base) * 100;
}
