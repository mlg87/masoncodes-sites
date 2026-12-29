import { expect, test } from "vitest";
import { beatAt, isAccidentalTap, landedText } from "../src/dictation.ts";
import { SAMPLE } from "../src/facts.ts";

test("a press under a quarter second is an accidental tap and cancels", () => {
  expect(isAccidentalTap(249)).toBe(true);
  expect(isAccidentalTap(250)).toBe(false);
});

test("the three beats switch at one third and two thirds of the scene", () => {
  expect([0, 0.33, 0.34, 0.66, 0.67, 1].map(beatAt)).toEqual([0, 0, 1, 1, 2, 2]);
});

test("the sentence lands only in the final quarter and is whole at the end", () => {
  expect(landedText(0.5)).toBe("");
  expect(landedText(1)).toBe(SAMPLE);
});
