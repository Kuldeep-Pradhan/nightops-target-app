import { describe, expect, it } from "vitest";
import { medianLatencyMs } from "../src/modules/11-latency-percentile.js";

describe("11-latency-percentile", () => {
  it("returns 0 for empty samples", () => {
    expect(medianLatencyMs([])).toBe(0);
  });

  it("calculates median correctly for odd number of numerical samples", () => {
    expect(medianLatencyMs([100, 5, 20])).toBe(20);
  });

  it("calculates median correctly for even number of numerical samples", () => {
    expect(medianLatencyMs([10, 1000, 20, 5])).toBe(20);
  });

  it("sorts numerically rather than alphabetically", () => {
    expect(medianLatencyMs([10, 2, 30])).toBe(10);
  });
});
