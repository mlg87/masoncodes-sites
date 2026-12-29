import { imageSet } from "@sites/kit";
import { type MotionValue, motion } from "motion/react";
import type { Ref } from "react";
import styles from "./Mark.module.css";

// Written by scripts/images.mjs from assets/artwork/mark-3d/ (#195).
const IMAGES = imageSet(
  import.meta.glob<string>("../assets/generated/mark-*.{avif,webp,png}", {
    eager: true,
    import: "default",
  }),
);

const WIDTHS = [480, 960];
// The renders are square.
const SIDE = 960;

export type MarkAngle = "front-left" | "front" | "top";

interface MarkProps {
  angle: MarkAngle;
  // Places the mark in its sheet and sets `--mark-width`, its width while pinned.
  className?: string;
  // The rendered width, for `sizes`; the same expression as the class's `--mark-width`.
  sizes: string;
  // Degrees.
  rotate: MotionValue<number>;
  // A CSS length.
  y: MotionValue<string>;
  // The hero's mark is on screen at load, so it skips lazy loading.
  priority?: boolean;
  ref?: Ref<HTMLElement>;
}

// The 3D # mark, the poster graphic that recurs down the page (#195). Pure decoration: hidden from
// screen readers, and it never takes a click. A scene passes it to its <Scene> as the backdrop, which
// keeps it behind the sheet's content and clips it at the sheet's edges.
export function Mark({ angle, className, sizes, rotate, y, priority = false, ref }: MarkProps) {
  return (
    <motion.picture
      ref={ref}
      className={`${styles.mark} ${className}`}
      style={{ rotate, y }}
      aria-hidden="true"
      data-scene-visual=""
    >
      <source
        type="image/avif"
        srcSet={IMAGES.srcSet(`mark-${angle}`, WIDTHS, "avif")}
        sizes={sizes}
      />
      <source
        type="image/webp"
        srcSet={IMAGES.srcSet(`mark-${angle}`, WIDTHS, "webp")}
        sizes={sizes}
      />
      <img
        src={IMAGES.file(`mark-${angle}-960.png`)}
        width={SIDE}
        height={SIDE}
        alt=""
        loading={priority ? undefined : "lazy"}
        decoding="async"
      />
    </motion.picture>
  );
}
