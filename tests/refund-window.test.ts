import { describe, expect, it } from "vitest";
import { evaluateRefundFeePercent } from "../src/modules/05-refund-window.js";

describe("evaluateRefundFeePercent", () => {
  it("returns 100 for negative days elapsed", () => {
    expect(evaluateRefundFeePercent(-1)).toBe(100);
  });

  it("returns 0 for days elapsed between 0 and 7", () => {
    expect(evaluateRefundFeePercent(0)).toBe(0);
    expect(evaluateRefundFeePercent(7)).toBe(0);
  });

  it("returns 10 for days elapsed between 8 and 14", () => {
    expect(evaluateRefundFeePercent(8)).toBe(10);
    expect(evaluateRefundFeePercent(14)).toBe(10);
  });

  it("returns 25 for days elapsed between 15 and 30", () => {
    expect(evaluateRefundFeePercent(15)).toBe(25);
    expect(evaluateRefundFeePercent(30)).toBe(25);
  });

  it("returns 100 for days elapsed greater than 30", () => {
    expect(evaluateRefundFeePercent(31)).toBe(100);
    expect(evaluateRefundFeePercent(50)).toBe(100);
  });
});
