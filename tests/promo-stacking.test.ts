import { describe, expect, it } from "vitest";
import { combinePromoPercentages } from "../src/modules/28-promo-stacking.js";

describe("combinePromoPercentages", () => {
  it("combines stackable promo percentages correctly under cap", () => {
    expect(combinePromoPercentages(10, 15, true)).toBe(25);
  });

  it("caps stackable promo percentages at 40", () => {
    expect(combinePromoPercentages(30, 20, true)).toBe(40);
  });

  it("returns primary percentage when not stackable", () => {
    expect(combinePromoPercentages(25, 10, false)).toBe(25);
  });

  it("returns zero when primary percentage is NaN", () => {
    expect(combinePromoPercentages(NaN, 10, true)).toBe(0);
  });

  it("returns zero when secondary percentage is NaN", () => {
    expect(combinePromoPercentages(15, NaN, true)).toBe(0);
  });

  it("clamps negative results to zero", () => {
    expect(combinePromoPercentages(-10, -5, true)).toBe(0);
  });
});
