import { describe, expect, it } from "vitest";
import { clampPromotionalDiscount } from "../src/modules/04-discount-cap.js";

describe("clampPromotionalDiscount", () => {
  it("clamps discount within cap and 0", () => {
    expect(clampPromotionalDiscount(100, 30)).toBe(30);
    expect(clampPromotionalDiscount(100, 60)).toBe(50);
    expect(clampPromotionalDiscount(100, -10)).toBe(0);
  });

  it("returns 0 when subtotal is zero or negative", () => {
    expect(clampPromotionalDiscount(0, 30)).toBe(0);
    expect(clampPromotionalDiscount(-50, 30)).toBe(0);
  });
});
