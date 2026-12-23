import { describe, expect, it } from "vitest";
import { computeMerchantNetPayout } from "../../src/modules/10-payout-split.js";

describe("computeMerchantNetPayout", () => {
  it("calculates net payout correctly with standard fee ratio", () => {
    expect(computeMerchantNetPayout(100, 0.1)).toBe(90);
  });

  it("returns zero when feeRatio is NaN", () => {
    expect(computeMerchantNetPayout(100, NaN)).toBe(0);
  });

  it("returns zero when grossAmount is non-positive", () => {
    expect(computeMerchantNetPayout(0, 0.1)).toBe(0);
    expect(computeMerchantNetPayout(-50, 0.1)).toBe(0);
  });
});
