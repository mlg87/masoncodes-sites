import { useProgress } from "../useProgress.ts";
import styles from "./Ask.module.css";

// The recipe names and descriptions are the README's. The answers are sample output written for
// this page, not produced from a meeting (#11).
const RECIPES = [
  {
    command: "/follow-up",
    description:
      "A follow-up email with decisions, action items, and open questions, under 200 words.",
    answer:
      "Hi Priya, thanks for the call. We agreed to launch on Friday, if the export tests pass. You will run the tests and write the release notes. Open question: who confirms the Friday slot with support?",
  },
  {
    command: "/actions",
    description: "All action items, grouped by owner.",
    answer:
      "Priya: run the export tests; write the release notes.\nMe: confirm the Friday slot with support.",
  },
  {
    command: "/decisions",
    description: "Decisions, who made each one, and why.",
    answer:
      "Launch on Friday, if the export tests pass. Decided by Priya, because the tests gate the release.",
  },
  {
    command: "/questions",
    description: "Open questions, and who must answer each.",
    answer: "Who confirms the Friday slot with support? Me.",
  },
  {
    command: "/mine",
    description: "Every task you agreed to do, with dates.",
    answer: "Confirm the Friday slot with support, by Thursday.",
  },
] as const;

export function Ask() {
  const active = useProgress((p) => Math.min(RECIPES.length - 1, Math.floor(p * RECIPES.length)));
  const recipe = RECIPES[active] ?? RECIPES[0];

  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>Ask the meeting a question.</h2>
        <p>
          Type a recipe into the chat to ask a finished meeting for what you need: follow-up,
          actions, decisions, questions, or your own tasks.
        </p>
        <ul className={styles.recipes}>
          {RECIPES.map((r, i) => (
            <li key={r.command} data-active={i === active || undefined}>
              <code>{r.command}</code>
              <span>{r.description}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.stage} data-scene-visual="">
        <p className={styles.prompt}>
          <code>{recipe.command}</code>
        </p>
        <p className={styles.answer}>{recipe.answer}</p>
        <p className={styles.caption}>Sample answers, written for this page.</p>
      </div>
    </div>
  );
}
