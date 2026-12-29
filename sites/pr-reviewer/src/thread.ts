import { clamp } from "@sites/kit";

// Which of `count` steps a scroll position has reached. Each step gets an equal share of the
// scene's range, and the last step holds at the end, so progress 1 always shows the final state
// (#23).
export function stageAt(progress: number, count: number): number {
  return Math.min(count - 1, Math.floor(clamp(progress) * count));
}
