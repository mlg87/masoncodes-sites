import { expect, test } from "vitest";
import { level, paceVerdict } from "../src/usage.ts";

test("a gauge turns amber at 70% used and red at 90%", () => {
  expect([0, 69, 70, 89, 90, 100].map(level)).toEqual([
    "blue",
    "blue",
    "amber",
    "amber",
    "red",
    "red",
  ]);
});

test("a pace verdict is a reserve, on pace within 2 points, or when the limit runs out", () => {
  expect(paceVerdict(38, 52, "1d")).toBe("14% in reserve");
  expect(paceVerdict(50, 52, "1d")).toBe("On pace");
  expect(paceVerdict(54, 52, "1d")).toBe("On pace");
  expect(paceVerdict(71, 68, "1d 22h")).toBe("Runs out in 1d 22h");
});
