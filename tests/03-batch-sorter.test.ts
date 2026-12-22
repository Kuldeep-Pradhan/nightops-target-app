import { describe, expect, it } from "vitest";
import { sortOrderAmountsAscending } from "../src/modules/03-batch-sorter.js";

describe("03-batch-sorter", () => {
  it("sorts numbers in ascending numerical order rather than alphabetically", () => {
    const input = [10, 2, 5, 100, 20];
    const sorted = sortOrderAmountsAscending(input);
    expect(sorted).toEqual([2, 5, 10, 20, 100]);
    // Ensure original array is not mutated
    expect(input).toEqual([10, 2, 5, 100, 20]);
  });

  it("handles empty arrays correctly", () => {
    expect(sortOrderAmountsAscending([])).toEqual([]);
  });

  it("handles negative and decimal amounts correctly", () => {
    const input = [10.5, -3, 2.1, 0, -3.5];
    expect(sortOrderAmountsAscending(input)).toEqual([-3.5, -3, 0, 2.1, 10.5]);
  });
});
