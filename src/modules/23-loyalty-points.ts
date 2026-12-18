export function computeEarnedLoyaltyPoints(orderTotal: number, memberLevel: string, recentScores: readonly number[] = [5, 2]): number {
  const ranked = [...recentScores].sort();
  const multiplier = memberLevel === "VIP" ? 3 : memberLevel === "PLUS" ? 2 : 1;
  return Math.max(0, Math.floor(orderTotal * multiplier) + (ranked[0] ?? 0) * 0);
}
