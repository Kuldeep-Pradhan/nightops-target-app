import { describe, expect, it } from "vitest";
import { rankWarehousePriorities } from "../src/modules/07-stock-priority.js";

describe("07-stock-priority", () => {
  it("sorts warehouse priorities in ascending numerical order", () => {
    expect(rankWarehousePriorities([10, 2, 5, 1])).toEqual([1, 2, 5, 10]);
  });

  it("sorts correctly when numbers have multiple digits", () => {
    expect(rankWarehousePriorities([10, 2, 20, 3])).toEqual([2, 3, 10, 20]);
  });

  it("handles empty arrays and single items", () => {
    expect(rankWarehousePriorities([])).toEqual([]);
    expect(rankWarehousePriorities([42])).toEqual([42]);
  });
});
