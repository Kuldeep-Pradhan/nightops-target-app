import { describe, expect, it } from "vitest";
import { combinePromoPercentages } from "../src/modules/28-promo-stacking.js";

describe("28-promo-stacking", () => {
  it("combines stackable promo percentages correctly", () => {
    expect(combinePromoPercentages(10, 15, true)).toBe(25);
  });

  it("caps stackable promo percentages at 40", () => {
    expect(combinePromoPercentages(30, 20, true)).toBe(40);
  });

  it("returns primary percentage when not stackable", () => {
    expect(combinePromoPercentages(20, 15, false)).toBe(20);
  });

  it("handles NaN primary percentage using Number.isNaN", () => {
    expect(combinePromoPercentages(NaN, 15, true)).toBe(0);
  });

  it("handles NaN secondary percentage using Number.isNaN", () => {
    expect(combinePromoPercentages(15, NaN, true)).toBe(0);
  });

  it("clamps negative results to 0", () => {
    expect(combinePromoPercentages(-5, -10, false)).toBe(0);
  });
});
