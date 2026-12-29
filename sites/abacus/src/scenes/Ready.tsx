import { clamp } from "@sites/kit";
import { Glyph, Terminal } from "../ui/Terminal.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Ready.module.css";

const KEYS = [
  ["↑↓", "move"],
  ["Tab", "detail"],
  ["A", "queue ready"],
  ["?", "help"],
] as const;

// The sample chain: ab-30 waits on ab-29, and ab-31 waits on ab-30. Closing ab-29 at progress 0.5
// makes ab-30 ready; ab-31 stays blocked until ab-30 closes.
export function Ready() {
  const t = useProgress((p) => Math.round(100 * clamp(p)) / 100);
  const closed = t >= 0.5;

  return (
    <div className={styles.ready}>
      <div className={styles.copy}>
        <h2>Ready means it can start.</h2>
        <p>
          abacus is stricter than bd ready. A bead is ready when every blocks target is closed and
          no ancestor is blocked. An epic is ready only when one of its children is.
        </p>
        <ul className={styles.legend}>
          <li>
            <Glyph glyph="○" /> ready
          </li>
          <li>
            <Glyph glyph="●" /> blocked
          </li>
          <li>
            <Glyph glyph="◐" /> in progress
          </li>
          <li>
            <Glyph glyph="✓" /> closed
          </li>
        </ul>
      </div>
      <div className={styles.visual} data-scene-visual>
        <Terminal view="tree" keys={KEYS}>
          <div className={styles.row}>
            <Glyph glyph={closed ? "✓" : "○"} /> <span className={styles.id}>ab-29</span> Write the
            migration
          </div>
          <div className={styles.row}>
            <Glyph glyph={closed ? "○" : "●"} /> <span className={styles.id}>ab-30</span> Backfill
            the rows
            {!closed && <span className={styles.cause}> blocked by ab-29</span>}
          </div>
          <div className={styles.row}>
            <Glyph glyph="●" /> <span className={styles.id}>ab-31</span> Ship the release
            <span className={styles.cause}> blocked by ab-30</span>
          </div>
        </Terminal>
      </div>
    </div>
  );
}
