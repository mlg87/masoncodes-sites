import { useState } from "react";
import { SAMPLE_LINES } from "../transcript.ts";
import { useProgress } from "../useProgress.ts";
import styles from "./Notes.module.css";

const TEMPLATES = [
  "Automatic",
  "General meeting",
  "1:1",
  "Standup",
  "Customer call",
  "Interview",
  "Project review",
];

// Each note cites the sample lines it came from. Sample notes, written for this page.
const NOTES = [
  { text: "Launch is set for Friday, if the export tests pass.", cites: ["s1", "s2"] },
  { text: "Priya runs the export tests and writes the release notes.", cites: ["s3"] },
  { text: "Open question: who confirms the Friday slot with support?", cites: ["s2"] },
];

export function Notes() {
  // Scroll decides which note is in focus; a citation chip overrides it until the next scroll.
  const scrolled = useProgress((p) => Math.min(NOTES.length - 1, Math.floor(p * NOTES.length)));
  const [picked, setPicked] = useState<string | null>(null);
  const focusedLine = picked ?? SAMPLE_LINES[scrolled]?.id;

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>Notes that point back to the words.</h2>
        <p>
          Templates shape the notes: general meeting, 1:1, standup, customer call, interview, or
          project review, or Automatic. Each note cites the transcript line it came from. Open a
          citation to see that line.
        </p>
        <ul className={styles.templates} aria-label="Templates">
          {TEMPLATES.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
      <div className={styles.stage} data-scene-visual="">
        <ul className={styles.notes}>
          {NOTES.map((note, i) => (
            <li key={note.text} data-active={i === scrolled || undefined}>
              <span>{note.text}</span>
              {note.cites.map((id) => {
                const line = SAMPLE_LINES.find((l) => l.id === id);
                return (
                  <button
                    key={id}
                    type="button"
                    className={styles.chip}
                    aria-pressed={focusedLine === id}
                    onClick={() => setPicked(id)}
                  >
                    {line?.time} {line?.who}
                  </button>
                );
              })}
            </li>
          ))}
        </ul>
        <p className={styles.caption}>Sample notes, written for this page.</p>
        <p className={styles.quote} data-line={focusedLine}>
          {SAMPLE_LINES.find((l) => l.id === focusedLine)?.text}
        </p>
      </div>
    </div>
  );
}
