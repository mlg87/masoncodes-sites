import type { Block } from "../blocks.ts";
import { Patch } from "../ui/Patch.tsx";
import styles from "./Setup.module.css";

const SOURCES: { color: Block; title: string; text: string }[] = [
  {
    color: "cream",
    title: "Signed in to Claude Code?",
    text: "You are done. Clusage asks Claude Code for your usage, which costs nothing and never hands over your login.",
  },
  {
    color: "pink",
    title: "No Claude Code?",
    text: "Paste your claude.ai session cookie once. It stays on your Mac, and is sent only to claude.ai.",
  },
  {
    color: "navy",
    title: "Using Codex?",
    text: "Costs are worked out on your Mac from ~/.codex/sessions. Limits are fetched with the Codex CLI's own sign-in.",
  },
];

export function Setup() {
  return (
    <div className={styles.setup}>
      <h2>No setup, no API key.</h2>
      <ul className={styles.cards}>
        {SOURCES.map(({ color, title, text }) => (
          <li key={title}>
            <Patch color={color} className={styles.card}>
              <h3 className={styles.title}>{title}</h3>
              <p>{text}</p>
            </Patch>
          </li>
        ))}
      </ul>
    </div>
  );
}
