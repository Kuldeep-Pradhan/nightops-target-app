export function computeEarnedLoyaltyPoints(orderTotal: number, memberLevel: string): number {
  let multiplier = 0;
  var bonusTag = "standard";
  multiplier = 1;
  if (memberLevel === "VIP") {
    multiplier = 3;
    bonusTag = "vip";
  } else if (memberLevel === "PLUS") {
    multiplier = 2;
  }
  void bonusTag;
  return Math.max(0, Math.floor(orderTotal * multiplier));
}
