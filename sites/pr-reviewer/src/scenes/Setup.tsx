import { Button } from "@sites/kit";
import { CodeBlock } from "../ui/CodeBlock.tsx";
import styles from "./Setup.module.css";

const REPO = "https://github.com/mlg87/pr-reviewer-slack-notify-action";

// The README's workflow, with the pinned release. `$` is escaped where GitHub's `${{ }}`
// expressions would start a template interpolation.
const WORKFLOW = `name: PR Review Slack Notify
permissions:
  contents: read
  pull-requests: write
on:
  pull_request:
    types: [opened, ready_for_review, labeled]
  pull_request_review:
    types: [submitted, dismissed]
  push:
    branches:
      - main
env:
  AWS_ACCESS_KEY_ID: \${{ secrets.YOUR_AWS_ACCESS_KEY_ID }}
  AWS_SECRET_ACCESS_KEY: \${{ secrets.YOUR_AWS_SECRET_ACCESS_KEY }}
jobs:
  notify:
    runs-on: ubuntu-latest
    steps:
      - uses: mlg87/pr-reviewer-slack-notify-action@${__RELEASE__.tag}
        with:
          aws-region: us-west-2
          aws-s3-bucket: my-bucket
          aws-s3-object-key: path/to/engineer-github-slack-mapping.json
          base-branch: main
          bot-token: \${{ secrets.SLACK_BOT_TOKEN }}
          channel-id: C0000000000 # sample: copy your channel's ID
          github-token: \${{ secrets.GH_TOKEN }}
          label-for-initial-notification: ready for review
          verbose: false`;

// Sample data: the GitHub login and Slack ID are placeholders (#23).
const REVIEWER_MAP = `{
  "engineers": [
    { "github_username": "sample-author", "slack_id": "U0000000000" }
  ]
}`;

export function Setup() {
  return (
    <div className={styles.setup}>
      <h2>Set it up in one workflow file.</h2>
      <p className={styles.lede}>
        Save this as a file in <code>.github/workflows/</code>, then fill in your own bucket,
        channel, and label. The README lists every input.
      </p>
      <CodeBlock label="Workflow file" code={WORKFLOW} />
      <div className={styles.columns}>
        <section className={styles.column}>
          <h3>Slack</h3>
          <ol className={styles.list}>
            <li>
              Create a Slack app with Bots and Permissions. Installing it to the workspace usually
              needs an admin.
            </li>
            <li>
              Give the bot <code>chat:write</code>, <code>reactions:read</code>, and{" "}
              <code>reactions:write</code>. Install it, then invite it to the channel.
            </li>
            <li>
              Store the bot token as <code>SLACK_BOT_TOKEN</code>, from OAuth &amp; Permissions. Put
              the channel ID in <code>channel-id</code>.
            </li>
          </ol>
        </section>
        <section className={styles.column}>
          <h3>Reviewer map</h3>
          <p>
            The action reads a JSON file from S3 that maps GitHub logins to Slack IDs. Its IAM user
            needs read access to that one object.
          </p>
          <CodeBlock label="Sample reviewer map JSON" code={REVIEWER_MAP} />
        </section>
      </div>
      <div className={styles.actions}>
        <Button variant="solid" href={__RELEASE__.downloadUrl}>
          Read release {__RELEASE__.tag}
        </Button>
        <a href={REPO}>Source on GitHub</a>
      </div>
    </div>
  );
}
