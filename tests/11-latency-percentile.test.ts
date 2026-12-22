import { describe, expect, it } from "vitest";
import { medianLatencyMs } from "../src/modules/11-latency-percentile.ts";

describe("11-latency-percentile", () => {
  it("returns 0 for empty samples", () => {
    expect(medianLatencyMs([])).toBe(0);
  });

  it("calculates median correctly for odd number of samples", () => {
    expect(medianLatencyMs([10, 50, 20])).toBe(20);
  });

  it("calculates median correctly for even number of samples", () => {
    expect(medianLatencyMs([10, 100, 20, 50])).toBe(50);
  });

  it("sorts numerically rather than lexicographically", () => {
    expect(medianLatencyMs([100, 20, 3])).toBe(20);
  });
});
