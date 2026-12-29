import { clamp } from "@sites/kit";
import { useProgress } from "../useProgress.ts";
import styles from "./Owners.module.css";

// A sample CODEOWNERS file. The author is listed too, and the action skips them (#23).
const CODEOWNERS = [
  "# .github/CODEOWNERS (sample)",
  "*         @ada @grace",
  "/api/     @grace @linus",
  "/docs/    @sample-author",
].join("\n");

const REVIEWERS = ["ada", "grace", "linus"];
const AUTHOR = "sample-author";

export function Owners() {
  // Reviewers fill in one at a time. The first is always shown, so the list never reads empty.
  const shown = useProgress((progress) =>
    Math.min(REVIEWERS.length, 1 + Math.floor(clamp(progress) * REVIEWERS.length)),
  );

  return (
    <div className={styles.owners}>
      <div className={styles.copy}>
        <h2>CODEOWNERS picks the reviewers.</h2>
        <p>
          When a PR opens, the action reads every owner in your CODEOWNERS file, not only the owners
          of the files that changed. It skips the author and assigns the rest.
        </p>
        <p>
          A team expands to its members when the token can read organization members. Without that
          permission, the team itself is assigned.
        </p>
      </div>
      <div className={styles.panel}>
        <pre className={styles.file}>
          <code>{CODEOWNERS}</code>
        </pre>
        <div className={styles.pr} data-scene-visual="">
          <h3>Sample PR · Add retry backoff</h3>
          <p className={styles.label}>Reviewers</p>
          <ul className={styles.reviewers}>
            {REVIEWERS.map((name, index) => (
              <li key={name} data-shown={index < shown || undefined}>
                @{name}
              </li>
            ))}
          </ul>
          <p className={styles.skipped}>@{AUTHOR} is the author, so the action skips them.</p>
        </div>
      </div>
    </div>
  );
}
