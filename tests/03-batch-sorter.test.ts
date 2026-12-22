import { describe, expect, it } from "vitest";
import { sortOrderAmountsAscending } from "../src/modules/03-batch-sorter.js";

describe("03-batch-sorter", () => {
  it("sorts order amounts in ascending numeric order", () => {
    const amounts = [105, 10, 200, 50, 9];
    const sorted = sortOrderAmountsAscending(amounts);
    expect(sorted).toEqual([9, 10, 50, 105, 200]);
    // Ensure original array is not mutated
    expect(amounts).toEqual([105, 10, 200, 50, 9]);
  });

  it("handles empty arrays", () => {
    expect(sortOrderAmountsAscending([])).toEqual([]);
  });

  it("handles arrays with negative numbers and decimals", () => {
    expect(sortOrderAmountsAscending([3.5, -1.2, 0, 2.1])).toEqual([-1.2, 0, 2.1, 3.5]);
  });
});
