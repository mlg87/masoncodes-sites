import { MenuBar } from "../ui/MenuBar.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Notices.module.css";

// The README's detection order: a meeting app or browser takes the mic, LapCat asks, then records.
type Step = "detect" | "prompt" | "recording";

export function Notices() {
  const step = useProgress<Step>((p) => (p < 0.34 ? "detect" : p < 0.67 ? "prompt" : "recording"));

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>It notices the meeting. You decide when to record.</h2>
        <p>
          When Zoom or a browser starts using the microphone, or a calendar meeting begins, LapCat
          asks “Record …?”. “Not now” stops prompts from that app for 10 minutes. The menu-bar icon
          changes to a record symbol with the elapsed time.
        </p>
        <p className="muted">
          Watched by default: Zoom, Chrome, Safari, Arc, Edge, Brave, and Firefox.
        </p>
      </div>
      <div className={styles.stage} data-scene-visual="">
        {step === "detect" ? (
          <div className={styles.card}>
            <p className={styles.label}>Zoom is using the microphone.</p>
          </div>
        ) : null}
        {step === "prompt" ? (
          <div className={styles.card}>
            <h3>Record “Zoom”?</h3>
            <div className={styles.buttons}>
              <span className={styles.fake} data-primary="">
                Record
              </span>
              <span className={styles.fake}>Not now</span>
            </div>
          </div>
        ) : null}
        {step === "recording" ? (
          <>
            <MenuBar recording elapsed="0:04" />
            <p className={styles.label}>Recording “Zoom”.</p>
          </>
        ) : null}
      </div>
    </div>
  );
}
