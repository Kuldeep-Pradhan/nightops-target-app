import { describe, expect, it } from "vitest";
import { rankWarehousePriorities } from "../src/modules/07-stock-priority.js";

describe("rankWarehousePriorities", () => {
  it("sorts numbers numerically in ascending order", () => {
    expect(rankWarehousePriorities([10, 2, 5, 1])).toEqual([1, 2, 5, 10]);
  });

  it("handles empty arrays", () => {
    expect(rankWarehousePriorities([])).toEqual([]);
  });

  it("handles negative numbers and zero", () => {
    expect(rankWarehousePriorities([0, -3, 5, -1])).toEqual([-3, -1, 0, 5]);
  });
});
