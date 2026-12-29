import { useMotionMode } from "@sites/kit";
import { stageAt } from "../thread.ts";
import { useProgress } from "../useProgress.ts";
import styles from "./Quiet.module.css";

// Three action inputs that keep the channel quiet. The names and their `false` defaults come from
// the README (#23); `"true"` is the opt-in value.
const RULES = [
  {
    title: "Drafts stay quiet",
    input: 'ignore-draft-prs: "true"',
    text: "A draft PR posts no Slack message.",
  },
  {
    title: "A label opts out",
    input: 'silence-on-quiet-label: "true"',
    text: "A PR with the quiet label posts no Slack message.",
  },
  {
    title: "No red X",
    input: 'fail-silently: "true"',
    text: "A failed run logs a warning instead of failing the workflow.",
  },
];

export function Quiet() {
  const pinned = useMotionMode() === "pinned";
  const active = useProgress((progress) => stageAt(progress, RULES.length));

  return (
    <div className={styles.quiet}>
      <h2>Quiet when it should be.</h2>
      <p className={styles.lede}>
        Three inputs keep the action from posting, or from failing the run, when you don't want it
        to.
      </p>
      <ul className={styles.rules}>
        {RULES.map(({ title, input, text }, index) => (
          <li
            key={title}
            className={styles.rule}
            data-active={!pinned || index === active || undefined}
          >
            <h3>{title}</h3>
            <p>{text}</p>
            <code>{input}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
