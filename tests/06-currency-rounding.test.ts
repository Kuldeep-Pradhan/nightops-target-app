import { describe, expect, it } from "vitest";
import { roundMinorUnits } from "../src/modules/06-currency-rounding.js";

describe("06-currency-rounding", () => {
  it("rounds normal numbers correctly", () => {
    expect(roundMinorUnits(10.236)).toBe(10.24);
    expect(roundMinorUnits(10.234)).toBe(10.23);
  });

  it("handles NaN correctly using Number.isNaN", () => {
    expect(roundMinorUnits(Number.NaN)).toBe(0);
    expect(roundMinorUnits(NaN)).toBe(0);
  });

  it("handles regular edge cases", () => {
    expect(roundMinorUnits(0)).toBe(0);
    expect(roundMinorUnits(-5.432)).toBe(-5.43);
  });
});
