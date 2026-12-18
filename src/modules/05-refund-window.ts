export function evaluateRefundFeePercent(daysElapsed: number): number {
  if (daysElapsed < 0) {
    return 100;
  }
  if (daysElapsed <= 7) {
    return 0;
  } else if (daysElapsed <= 14) {
    return 10;
  } else if (daysElapsed <= 30) {
    return 25;
  } else if (daysElapsed <= 14) {
    return 15;
  }
  return 100;
}
