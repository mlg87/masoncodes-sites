import { useMotionMode } from "@sites/kit";
import { stageAt } from "../thread.ts";
import { type Reaction, SlackMessage } from "../ui/Slack.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Thread.module.css";

// The steps of one PR's thread. The action swaps the message's single reaction at each step
// (clearReactions in src/utils), so the emoji names are the ones it sends (#23).
const STEPS: { title: string; text: string; reaction: Reaction | null }[] = [
  {
    title: "Label applied",
    text: "The mention posts to the channel and @-mentions the reviewers.",
    reaction: null,
  },
  {
    title: "Changes requested",
    text: "The review's text goes into the thread, and the message gets the stop sign.",
    reaction: { name: "octagonal_sign", glyph: "🛑" },
  },
  {
    title: "Approved",
    text: "The stop sign is replaced with a check mark.",
    reaction: { name: "white_check_mark", glyph: "✅" },
  },
  {
    title: "Merged",
    text: "A push to the base branch swaps in the ship-it squirrel.",
    reaction: { name: "ship-it", glyph: "🐿️" },
  },
];

export function Thread() {
  const pinned = useMotionMode() === "pinned";
  const stage = useProgress((progress) => stageAt(progress, STEPS.length));
  const shown = (index: number) => !pinned || index === stage || undefined;
  const reaction = STEPS[stage]?.reaction ?? null;

  return (
    <div className={styles.thread}>
      <div className={styles.copy}>
        <h2>One thread follows the PR to merge.</h2>
        <ol className={styles.steps}>
          {STEPS.map(({ title, text }, index) => (
            <li key={title} className={styles.step} data-active={shown(index)}>
              <span className={styles.number} aria-hidden="true">
                {index + 1}
              </span>
              <p>
                <b>{title}.</b> {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <div className={styles.panel} data-scene-visual="">
        <p className={styles.channel}># eng-reviews · sample thread</p>
        <SlackMessage
          author="PR Reviewer"
          initials="PR"
          time="10:42 AM"
          reactions={reaction ? [reaction] : []}
        >
          <b>@ada</b> <b>@grace</b> review requested on <b>Add retry backoff to the sync job</b>
        </SlackMessage>
        {stage >= 1 && (
          <SlackMessage author="grace" initials="GR" time="11:05 AM">
            Changes requested on <b>Add retry backoff to the sync job</b>: cap the backoff at 30
            seconds.
          </SlackMessage>
        )}
      </div>
    </div>
  );
}
