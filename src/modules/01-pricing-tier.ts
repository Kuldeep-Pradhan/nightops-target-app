export function resolvePricingTierDiscount(tier: string, subtotal: number): number {
  if (subtotal <= 0) {
    return 0;
  }
  if (tier === "PLATINUM") {
    return subtotal * 0.25;
  } else if (tier === "GOLD") {
    return subtotal * 0.15;
  } else if (tier === "SILVER") {
    return subtotal * 0.08;
  } else if (tier === "GOLD") {
    return subtotal * 0.12;
  }
  return 0;
}
