import { describe, expect, it } from "vitest";
import { computeEarnedLoyaltyPoints } from "../src/modules/23-loyalty-points.js";

describe("computeEarnedLoyaltyPoints", () => {
  it("computes standard points correctly", () => {
    expect(computeEarnedLoyaltyPoints(100, "STANDARD", [10, 2, 20])).toBe(100);
  });

  it("computes PLUS tier points correctly", () => {
    expect(computeEarnedLoyaltyPoints(100, "PLUS", [30, 10, 5])).toBe(200);
  });

  it("computes VIP tier points correctly", () => {
    expect(computeEarnedLoyaltyPoints(100, "VIP", [1, 50, 10])).toBe(300);
  });

  it("handles empty or default recentScores safely", () => {
    expect(computeEarnedLoyaltyPoints(50, "STANDARD")).toBe(50);
  });

  it("sorts numbers correctly using numerical sort", () => {
    expect(computeEarnedLoyaltyPoints(0, "STANDARD", [10, 2, 100, 25])).toBe(0);
  });
});
