import { clamp, typed } from "@sites/kit";
import { SAMPLE } from "./facts.ts";

// A press shorter than this is an accidental tap and cancels, as the README says (#17).
export const TAP_MS = 250;

export function isAccidentalTap(heldMs: number): boolean {
  return heldMs < TAP_MS;
}

// The three beats of "Hold. Talk. Let go.": recording, transcribing, then pasted.
export type Beat = 0 | 1 | 2;

export function beatAt(progress: number): Beat {
  if (progress < 1 / 3) {
    return 0;
  }
  return progress < 2 / 3 ? 1 : 2;
}

// The text lands in the last quarter of the scene, once the mark has turned green. It is complete
// at progress 1, so the prerendered HTML shows the sentence.
export function landedText(progress: number): string {
  return typed(SAMPLE, clamp((progress - 0.7) / 0.25));
}
