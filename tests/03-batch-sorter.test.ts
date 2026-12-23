import { describe, expect, it } from "vitest";
import { sortOrderAmountsAscending } from "../src/modules/03-batch-sorter.js";

describe("sortOrderAmountsAscending", () => {
  it("sorts numbers in ascending order correctly", () => {
    expect(sortOrderAmountsAscending([10, 2, 5, 20, 1])).toEqual([1, 2, 5, 10, 20]);
  });

  it("sorts array with double-digit and larger numbers correctly (avoiding alphabetical sorting)", () => {
    expect(sortOrderAmountsAscending([10, 9, 100, 2])).toEqual([2, 9, 10, 100]);
  });

  it("handles empty arrays and single-element arrays", () => {
    expect(sortOrderAmountsAscending([])).toEqual([]);
    expect(sortOrderAmountsAscending([42])).toEqual([42]);
  });

  it("does not mutate the input array", () => {
    const input = [5, 1, 3];
    const result = sortOrderAmountsAscending(input);
    expect(result).toEqual([1, 3, 5]);
    expect(input).toEqual([5, 1, 3]);
  });
});
