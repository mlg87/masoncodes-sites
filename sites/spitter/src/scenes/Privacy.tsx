import styles from "./Privacy.module.css";

// Each step is a fact from the README and Sources/: Apple's Speech framework does the work, and the
// app has no network code path (#17).
const FLOW = [
  { label: "Microphone", note: "Records while dictation is on." },
  { label: "Apple Speech", note: "Transcribes on this Mac." },
  { label: "Your cursor", note: "The text is pasted or left on the clipboard." },
];

export function Privacy() {
  return (
    <div className={styles.privacy}>
      <h2>Nothing leaves your Mac.</h2>
      <p className={styles.lede}>
        Apple's Speech framework transcribes on-device. No audio and no transcript are sent
        anywhere. Spitter has no account and no server.
      </p>
      <ol className={styles.flow}>
        {FLOW.map((step) => (
          <li key={step.label}>
            <strong>{step.label}</strong>
            <span>{step.note}</span>
          </li>
        ))}
      </ol>
      <p className={styles.none}>Network: no step in this path.</p>
    </div>
  );
}
