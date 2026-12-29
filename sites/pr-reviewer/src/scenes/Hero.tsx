import { Button } from "@sites/kit";
import { SlackMessage } from "../ui/Slack.tsx";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Reviewers get pinged in Slack the moment a PR is ready.</h1>
      <p className={styles.lede}>
        PR Reviewer is a GitHub Action. When a label goes on a pull request, it posts one Slack
        message that @-mentions the PR's reviewers. Reviews, pushes, and the merge land in the same
        thread.
      </p>
      <figure className={styles.stage} data-scene-visual="">
        <figcaption className={styles.caption}>Sample message in #eng-reviews</figcaption>
        <div className={styles.panel}>
          <SlackMessage author="PR Reviewer" initials="PR" time="10:42 AM">
            <b>@ada</b> <b>@grace</b> review requested on <b>Add retry backoff to the sync job</b>
          </SlackMessage>
        </div>
      </figure>
      <div className={styles.actions}>
        <Button variant="primary" href="#setup">
          Set it up
        </Button>
      </div>
      <p className={styles.requirements}>
        Version {__RELEASE__.version} · MIT licensed · Runs on GitHub Actions
      </p>
    </div>
  );
}
