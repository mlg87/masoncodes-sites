import { level } from "../usage.ts";
import styles from "./Bar.module.css";

interface BarProps {
  // Percent of the limit used.
  used: number;
  // What the bar draws: the share used, or the share left, as the Remaining Capacity layout does.
  show?: "used" | "left";
  // Where an even burn would be by now, percent.
  expected?: number;
  // Each surface colors the three levels its own way. "share" is a proportion, not a limit, so it
  // never changes color.
  tone: "menu" | "capacity" | "panel" | "share";
  className?: string;
}

export function Bar({ used, show = "used", expected, tone, className }: BarProps) {
  return (
    <span
      className={[styles.track, styles[tone], className].filter(Boolean).join(" ")}
      data-level={tone === "share" ? undefined : level(used)}
      aria-hidden="true"
    >
      <span className={styles.fill} style={{ width: `${show === "used" ? used : 100 - used}%` }} />
      {expected !== undefined && <span className={styles.tick} style={{ left: `${expected}%` }} />}
    </span>
  );
}
