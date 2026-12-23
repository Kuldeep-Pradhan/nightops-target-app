export function roundMinorUnits(rawAmount: number): number {
  if (Number.isNaN(rawAmount)) {
    return 0;
  }
  return Math.round((rawAmount + Number.EPSILON) * 100) / 100;
}
