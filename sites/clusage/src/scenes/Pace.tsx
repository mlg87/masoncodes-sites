import { clamp } from "@sites/kit";
import { Bar } from "../ui/Bar.tsx";
import { paceVerdict } from "../usage.ts";
import { useProgress } from "../useProgress.ts";
import styles from "./Pace.module.css";

// From the start of the week's burn to the dropdown screenshot's own Fable row.
const START = { used: 38, expected: 52 };
const END = { used: 71, expected: 68 };

const LEGEND = [
  ["blue", "Blue under 70% used"],
  ["amber", "Amber from 70% to 89%"],
  ["red", "Red at 90% and up"],
] as const;

export function Pace() {
  const t = useProgress((progress) => Math.round(100 * clamp((progress - 0.1) / 0.65))) / 100;
  const used = Math.round(START.used + (END.used - START.used) * t);
  const expected = START.expected + (END.expected - START.expected) * t;
  const verdict = paceVerdict(used, expected, "1d 22h");

  return (
    <div className={styles.pace}>
      <div className={styles.copy}>
        <h2>Are you on pace?</h2>
        <p>
          Every meter has a tick where an even burn would be by now. Stay behind it and you have
          reserve. Get ahead of it and Clusage says when you will run out.
        </p>
      </div>
      <div className={styles.side} data-scene-visual="">
        <div className={styles.meter}>
          <p className={styles.row}>
            <span>
              <b>Weekly</b> <span className={styles.muted}>Fable only</span>
            </span>
            <span>
              <b>{used}%</b> <span className={styles.muted}>used</span>
            </span>
          </p>
          <Bar used={used} expected={expected} tone="panel" className={styles.gauge} />
          <p className={styles.row}>
            <span className={styles.muted}>Resets in 2d 6h · Sat 4:24 PM</span>
            <span className={styles.verdict}>{verdict}</span>
          </p>
        </div>
        <ul className={styles.legend}>
          {LEGEND.map(([color, text]) => (
            <li key={color}>
              <span className={styles.swatch} style={{ background: `var(--${color})` }} />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
