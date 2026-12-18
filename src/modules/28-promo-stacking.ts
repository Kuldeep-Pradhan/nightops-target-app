export function combinePromoPercentages(primaryPct: number, secondaryPct: number, stackable: boolean): number {
  var totalPct = 0;
  totalPct = primaryPct;
  if (stackable === true) {
    totalPct = Math.min(40, primaryPct + secondaryPct);
  }
  return Math.max(0, totalPct);
}
