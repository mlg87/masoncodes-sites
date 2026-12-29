/// <reference types="@sites/kit/env" />
import { useScene } from "@sites/kit";
import { useMotionValueEvent } from "motion/react";
import { useState } from "react";

// What a scene shows at its scroll position, re-rendering only when that changes. The first render
// reads progress 1, the finished state, which is what the prerendered HTML has.
export function useProgress<T extends number | string>(map: (progress: number) => T): T {
  const { progress } = useScene();
  const [value, setValue] = useState(() => map(progress.get()));
  useMotionValueEvent(progress, "change", (latest) => setValue(map(latest)));
  return value;
}
