import { describe, expect, it } from "vitest";
import { combinePromoPercentages } from "../src/modules/28-promo-stacking.js";

describe("combinePromoPercentages", () => {
  it("combines stackable promos correctly", () => {
    expect(combinePromoPercentages(10, 15, true)).toBe(25);
  });

  it("caps stackable promos at 40", () => {
    expect(combinePromoPercentages(30, 20, true)).toBe(40);
  });

  it("ignores secondary promo when not stackable", () => {
    expect(combinePromoPercentages(25, 10, false)).toBe(25);
  });

  it("handles NaN primary or secondary percentage", () => {
    expect(combinePromoPercentages(NaN, 10, true)).toBe(0);
    expect(combinePromoPercentages(10, NaN, true)).toBe(0);
    expect(combinePromoPercentages(NaN, NaN, false)).toBe(0);
  });

  it("clamps negative results to 0", () => {
    expect(combinePromoPercentages(-5, 10, false)).toBe(0);
  });
});
