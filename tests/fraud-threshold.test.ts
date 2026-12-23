import { describe, expect, it } from "vitest";
import { shouldHoldOrderForReview } from "../src/modules/08-fraud-threshold.js";

describe("shouldHoldOrderForReview", () => {
  it("holds orders when risk score is 80 or above and not allowlisted", () => {
    expect(shouldHoldOrderForReview(80, false)).toBe(true);
    expect(shouldHoldOrderForReview(95, false)).toBe(true);
  });

  it("does not hold orders when risk score is below 80 and not allowlisted", () => {
    expect(shouldHoldOrderForReview(79, false)).toBe(false);
    expect(shouldHoldOrderForReview(0, false)).toBe(false);
  });

  it("never holds orders when allowlisted regardless of risk score", () => {
    expect(shouldHoldOrderForReview(100, true)).toBe(false);
    expect(shouldHoldOrderForReview(50, true)).toBe(false);
  });
});
