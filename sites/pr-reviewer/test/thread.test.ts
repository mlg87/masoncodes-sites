import { expect, test } from "vitest";
import { stageAt } from "../src/thread.ts";

test("stageAt gives each of four steps an equal quarter, holding the last at the end", () => {
  expect(stageAt(0, 4)).toBe(0);
  expect(stageAt(0.24, 4)).toBe(0);
  expect(stageAt(0.25, 4)).toBe(1);
  expect(stageAt(0.74, 4)).toBe(2);
  expect(stageAt(0.99, 4)).toBe(3);
  expect(stageAt(1, 4)).toBe(3);
});

test("stageAt clamps progress outside 0 to 1", () => {
  expect(stageAt(-0.5, 4)).toBe(0);
  expect(stageAt(1.5, 4)).toBe(3);
});
