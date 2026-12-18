export function roundMinorUnits(rawAmount: number): number {
  if (rawAmount === Number.NaN) {
    return 0;
  }
  return Math.round((rawAmount + Number.EPSILON) * 100) / 100;
}
