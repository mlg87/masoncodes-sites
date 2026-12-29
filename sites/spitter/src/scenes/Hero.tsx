import { Button, CopyCommand, Keycap } from "@sites/kit";
import { type CSSProperties, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { isAccidentalTap } from "../dictation.ts";
import { INSTALL_COMMAND, SAMPLE } from "../facts.ts";
import styles from "./Hero.module.css";

// Typing speed for the landed sentence, so the result is visible rather than pasted at once (#17).
const TYPE_MS = 28;
const BARS = [18, 30, 44, 24, 38, 28, 16];

export function Hero() {
  const [held, setHeld] = useState(false);
  const [shown, setShown] = useState(SAMPLE.length);
  const [note, setNote] = useState("");
  const pressedAt = useRef(0);

  // Types the sentence in one character at a time after a valid release.
  useEffect(() => {
    if (shown >= SAMPLE.length) {
      return;
    }
    const id = window.setTimeout(() => setShown((count) => count + 1), TYPE_MS);
    return () => window.clearTimeout(id);
  }, [shown]);

  const press = () => {
    if (held) {
      return;
    }
    pressedAt.current = performance.now();
    setNote("");
    setHeld(true);
  };

  const release = () => {
    if (!held) {
      return;
    }
    setHeld(false);
    if (isAccidentalTap(performance.now() - pressedAt.current)) {
      setShown(SAMPLE.length);
      setNote("Released within a quarter second. Cancelled.");
      return;
    }
    setShown(0);
  };

  // A browser cannot see the fn key, so the focused keycap takes Space or Enter as its hold key.
  const onKeyDown = (event: KeyboardEvent) => {
    if ((event.key === " " || event.key === "Enter") && !event.repeat) {
      event.preventDefault();
      press();
    }
  };

  const onKeyUp = (event: KeyboardEvent) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      release();
    }
  };

  const text = held ? "Listening…" : SAMPLE.slice(0, shown);

  return (
    <div className={styles.hero}>
      <div className={styles.copy}>
        <h1>Local dictation for macOS, in the menu bar.</h1>
        <p className={styles.lede}>
          Hold a hotkey, talk, and let go. Spitter transcribes on this Mac, and the text lands in
          whatever you were typing into.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" href="#install">
            Install Spitter
          </Button>
          <a className={styles.textLink} href="https://github.com/mlg87/spitter">
            Source on GitHub
          </a>
        </div>
      </div>
      <div className={styles.stage} data-scene-visual="" data-held={held}>
        <button
          type="button"
          className={styles.key}
          aria-label="Hold fn to dictate, or hold Space or Enter"
          onPointerDown={press}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
          onBlur={release}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
        >
          <Keycap>fn</Keycap>
        </button>
        <div className={styles.wave} aria-hidden="true">
          {BARS.map((height, index) => (
            <span key={height} style={{ "--h": height, "--i": index } as CSSProperties} />
          ))}
        </div>
        <div className={styles.field}>
          <p className={styles.text}>{text}</p>
          <p className={styles.note} role="status">
            {note}
          </p>
        </div>
      </div>
      <div className={styles.install}>
        <CopyCommand command={INSTALL_COMMAND} />
        <p className={styles.requirements}>Version {__RELEASE__.version} · macOS 13 or later</p>
      </div>
    </div>
  );
}
