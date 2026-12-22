import { describe, expect, it } from "vitest";
import { sortOrderAmountsAscending } from "../src/modules/03-batch-sorter.js";

describe("sortOrderAmountsAscending", () => {
  it("sorts numbers in ascending order correctly", () => {
    expect(sortOrderAmountsAscending([10, 5, 20, 2])).toEqual([2, 5, 10, 20]);
  });

  it("handles numeric values correctly without alphabetical sorting issues", () => {
    expect(sortOrderAmountsAscending([10, 2, 1])).toEqual([1, 2, 10]);
  });
});
