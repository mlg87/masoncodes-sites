import { SAMPLE_LINES } from "../transcript.ts";
import { useProgress } from "../useProgress.ts";
import styles from "./Sides.module.css";

// Relative heights for the lane meters; fixed so the prerendered page is deterministic.
const BARS = [
  0.4, 0.7, 0.5, 0.9, 0.6, 0.3, 0.8, 0.52, 0.95, 0.45, 0.65, 0.35, 0.85, 0.55, 0.75, 0.42,
];

function Lane({ label }: { label: string }) {
  return (
    <div className={styles.lane}>
      <span className={styles.label}>{label}</span>
      <div className={styles.wave} aria-hidden="true">
        {BARS.map((height, i) => (
          <span
            key={height}
            style={{ height: `${height * 100}%`, animationDelay: `${i * 70}ms` }}
          />
        ))}
      </div>
    </div>
  );
}

export function Sides() {
  const shown = useProgress((p) => Math.round(p * SAMPLE_LINES.length));

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>Your side and theirs, kept apart.</h2>
        <p>
          LapCat records your microphone and the meeting audio as two sides. It transcribes on your
          Mac with Whisper or Parakeet. Automatic uses Parakeet on Apple silicon; Intel always uses
          Whisper.
        </p>
      </div>
      <div className={styles.stage} data-scene-visual="">
        <Lane label="Me" />
        <Lane label="Them" />
        <ol className={styles.transcript}>
          {SAMPLE_LINES.slice(0, shown).map((line) => (
            <li key={line.id}>
              <span className={styles.who}>
                {line.time} {line.who}
              </span>
              {line.text}
            </li>
          ))}
        </ol>
        <p className={styles.caption}>Sample meeting, invented for this page.</p>
      </div>
    </div>
  );
}
