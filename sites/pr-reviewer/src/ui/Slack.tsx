import type { ReactNode } from "react";
import styles from "./Slack.module.css";

export interface Reaction {
  // The Slack emoji name the action adds, so the reader can match it to the code (#23).
  name: string;
  glyph: string;
}

interface SlackMessageProps {
  author: string;
  initials: string;
  time: string;
  reactions?: Reaction[];
  children: ReactNode;
}

// A Slack message as the action posts it. Names, times, and review text are sample data.
export function SlackMessage({
  author,
  initials,
  time,
  reactions = [],
  children,
}: SlackMessageProps) {
  return (
    <article className={styles.message}>
      <span className={styles.avatar} aria-hidden="true">
        {initials}
      </span>
      <div className={styles.body}>
        <p className={styles.meta}>
          <b>{author}</b> <time>{time}</time>
        </p>
        <div className={styles.text}>{children}</div>
        {reactions.length > 0 && (
          <ul className={styles.reactions} aria-label="Reactions">
            {reactions.map(({ name, glyph }) => (
              <li key={name} className={styles.reaction}>
                <span aria-hidden="true">{glyph}</span>
                <code>:{name}:</code>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
