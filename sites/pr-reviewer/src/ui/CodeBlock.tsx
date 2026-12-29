import { useEffect, useRef, useState } from "react";
import styles from "./CodeBlock.module.css";

type Status = "idle" | "copied" | "failed";

const LABELS: Record<Status, string> = {
  idle: "Copy",
  copied: "Copied",
  failed: "Copy failed",
};

// A multi-line sample with a copy button. The kit's CopyCommand holds one line, and the workflow
// and reviewer map below span many (#23). A failed copy leaves the sample focusable so it can be
// selected by hand.
export function CodeBlock({ label, code }: { label: string; code: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const resetTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  async function copy() {
    window.clearTimeout(resetTimer.current);
    try {
      await navigator.clipboard.writeText(code);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    resetTimer.current = window.setTimeout(() => setStatus("idle"), 2000);
  }

  return (
    <figure className={styles.block}>
      <figcaption className={styles.label}>{label}</figcaption>
      <button type="button" className={styles.copy} onClick={copy} aria-live="polite">
        {LABELS[status]}
      </button>
      <pre className={styles.code}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}
