import { type Beat, beatAt, landedText } from "../dictation.ts";
import { menuState } from "../facts.ts";
import { MenuBarGlyph } from "../ui/MenuBarGlyph.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Hold.module.css";

const STEPS = [
  { title: "Hold fn.", body: "The mark turns pink. Spitter starts listening.", state: "recording" },
  {
    title: "Talk.",
    body: "The mark turns violet while your speech is transcribed on this Mac.",
    state: "transcribing",
  },
  {
    title: "Let go.",
    body: "The mark flashes green, and the text lands where your cursor is.",
    state: "pasted",
  },
] as const;

// Scroll drives the beat; the menu bar and the editor follow it, so the three steps read in order.
export function Hold() {
  const beat = useProgress<Beat>(beatAt);
  const text = useProgress(landedText);
  const state = menuState(STEPS[beat].state);

  return (
    <div className={styles.hold}>
      <div className={styles.copy}>
        <h2>Hold. Talk. Let go.</h2>
        <ol className={styles.steps}>
          {STEPS.map((step, index) => (
            <li key={step.title} data-active={index === beat} aria-current={index === beat}>
              <strong>{step.title}</strong> <span>{step.body}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.screen} data-scene-visual="">
        <div className={styles.menuBar}>
          <span className={styles.mark}>
            <MenuBarGlyph color={state.color} cut="#0c0d16" size={20} />
            <span>{state.name}</span>
          </span>
        </div>
        <div className={styles.editor}>
          <p className={styles.caption}>Sample text</p>
          <p className={styles.text}>{text}</p>
        </div>
      </div>
    </div>
  );
}
