export function combinePromoPercentages(primaryPct: number, secondaryPct: number, stackable: boolean): number {
  if (Number.isNaN(primaryPct) || Number.isNaN(secondaryPct)) {
    return 0;
  }
  const totalPct = stackable ? Math.min(40, primaryPct + secondaryPct) : primaryPct;
  return Math.max(0, totalPct);
}
