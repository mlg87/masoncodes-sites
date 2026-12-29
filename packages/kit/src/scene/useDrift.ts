import { type MotionValue, useTransform } from "motion/react";
import { useScene } from "./Scene.tsx";
import { usePinned } from "./usePinned.ts";

// Turns from `from` to `to` degrees and drifts `driftVh` down (negative rises) while the sheet
// slides in and then through the sheet's own screens. Static mode holds the start pose.
export function useDrift(
  from: number,
  to: number,
  driftVh: number,
): { rotate: MotionValue<number>; y: MotionValue<string> } {
  const { enter, progress } = useScene();
  const pinned = usePinned();
  const t = useTransform(
    [pinned, enter, progress],
    ([isPinned = 0, entered = 1, p = 1]: number[]) => (isPinned * (entered + p)) / 2,
  );
  const rotate = useTransform(t, [0, 1], [from, to]);
  const y = useTransform(t, (value) => `${driftVh * value}vh`);
  return { rotate, y };
}
