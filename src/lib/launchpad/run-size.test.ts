import { expect, test } from "bun:test";
import { runSize, runSizeProblem } from "./run-size";

test("a run's size is its recipients, its items, or one of each item for every recipient", () => {
  expect(runSize({ guests: ["a", "b"] })).toBe(2);
  expect(runSize({ items: [1, 2, 3], guests: [] })).toBe(3);
  expect(runSize({ items: [1, 2, 3] })).toBe(3);
  expect(runSize({ items: [1, 2, 3], guests: ["a", "b"] })).toBe(6);
  expect(runSize(undefined)).toBe(0);
});

test("a run above 500 assets is explained", () => {
  expect(runSizeProblem(100, 5)).toBeNull();
  expect(runSizeProblem(500, 0)).toBeNull();
  expect(runSizeProblem(100, 6)).toBe("A service can create up to 500 assets. This one would create 600.");
});
