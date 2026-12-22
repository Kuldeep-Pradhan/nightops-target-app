import { describe, expect, it } from "vitest";
import { combinePromoPercentages } from "../src/modules/28-promo-stacking.js";

describe("28-promo-stacking", () => {
  it("combines promo percentages when stackable", () => {
    expect(combinePromoPercentages(10, 15, true)).toBe(25);
  });

  it("caps stackable promo percentages at 40", () => {
    expect(combinePromoPercentages(30, 20, true)).toBe(40);
  });

  it("returns primary percentage when not stackable", () => {
    expect(combinePromoPercentages(20, 15, false)).toBe(20);
  });

  it("returns zero when primary is NaN", () => {
    expect(combinePromoPercentages(NaN, 15, true)).toBe(0);
  });

  it("returns zero when secondary is NaN", () => {
    expect(combinePromoPercentages(15, NaN, true)).toBe(0);
  });

  it("ensures non-negative return value", () => {
    expect(combinePromoPercentages(-10, -5, true)).toBe(0);
  });
});
