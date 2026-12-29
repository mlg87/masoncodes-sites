import { expect, test } from "vitest";
import { beadStatus, DISPATCH_BEADS, pressedKey } from "../src/dispatch.ts";

test("a bead is ready before its run starts, running until it ends, then done", () => {
  const ab23 = DISPATCH_BEADS.find((bead) => bead.id === "ab-23");
  if (ab23 === undefined) throw new Error("ab-23 missing from the sample");
  expect([0.49, 0.5, 0.89, 0.9].map((t) => beadStatus(ab23, t))).toEqual([
    "ready",
    "running",
    "running",
    "done",
  ]);
});

test("the decompose run never ends within the scene", () => {
  const ab24 = DISPATCH_BEADS.find((bead) => bead.id === "ab-24");
  if (ab24 === undefined) throw new Error("ab-24 missing from the sample");
  expect(beadStatus(ab24, 1)).toBe("running");
});

test("the pressed key changes at 0.2, 0.5, and 0.8", () => {
  expect([0, 0.19, 0.2, 0.49, 0.5, 0.79, 0.8, 1].map(pressedKey)).toEqual([
    "space",
    "space",
    "d",
    "d",
    "A",
    "A",
    "D",
    "D",
  ]);
});
