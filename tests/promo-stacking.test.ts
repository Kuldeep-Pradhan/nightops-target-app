import { describe, expect, it } from "vitest";
import { combinePromoPercentages } from "../src/modules/28-promo-stacking.js";

describe("promo-stacking module", () => {
  it("combines promo percentages when stackable", () => {
    expect(combinePromoPercentages(10, 15, true)).toBe(25);
  });

  it("caps stackable promo percentages at 40", () => {
    expect(combinePromoPercentages(30, 20, true)).toBe(40);
  });

  it("ignores secondary promo percentage when not stackable", () => {
    expect(combinePromoPercentages(20, 15, false)).toBe(20);
  });

  it("handles NaN correctly using Number.isNaN", () => {
    expect(combinePromoPercentages(NaN, 15, true)).toBe(0);
    expect(combinePromoPercentages(10, NaN, true)).toBe(0);
    expect(combinePromoPercentages(NaN, NaN, false)).toBe(0);
  });

  it("clamps negative totals to 0", () => {
    expect(combinePromoPercentages(-10, -5, true)).toBe(0);
  });
});
