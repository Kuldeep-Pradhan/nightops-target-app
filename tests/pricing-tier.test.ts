import { describe, expect, it } from "vitest";
import { resolvePricingTierDiscount } from "../src/modules/01-pricing-tier.js";

describe("resolvePricingTierDiscount", () => {
  it("returns zero for non-positive subtotals", () => {
    expect(resolvePricingTierDiscount("GOLD", 0)).toBe(0);
    expect(resolvePricingTierDiscount("GOLD", -50)).toBe(0);
  });

  it("returns correct discount for PLATINUM", () => {
    expect(resolvePricingTierDiscount("PLATINUM", 100)).toBe(25);
  });

  it("returns correct discount for GOLD", () => {
    expect(resolvePricingTierDiscount("GOLD", 100)).toBe(15);
  });

  it("returns correct discount for SILVER", () => {
    expect(resolvePricingTierDiscount("SILVER", 100)).toBe(8);
  });

  it("returns zero for unknown tiers", () => {
    expect(resolvePricingTierDiscount("BRONZE", 100)).toBe(0);
    expect(resolvePricingTierDiscount("", 100)).toBe(0);
  });
});
