import { type MotionValue, useMotionValue } from "motion/react";
import { useLayoutEffect } from "react";
import { useMotionMode } from "./useMotionMode.ts";

// The motion mode as a value (1 pinned, 0 static) for transforms. Static mode keeps every style
// attached but neutral: Motion leaves whatever it last wrote when a style goes away, so multiply
// by this instead of removing the style.
export function usePinned(): MotionValue<number> {
  const mode = useMotionMode();
  const pinned = useMotionValue(0);
  useLayoutEffect(() => {
    pinned.set(mode === "pinned" ? 1 : 0);
  }, [mode, pinned]);
  return pinned;
}
