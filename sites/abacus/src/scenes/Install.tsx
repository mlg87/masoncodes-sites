import { Button, CopyCommand } from "@sites/kit";
import { Mark } from "../ui/Mark.tsx";
import styles from "./Install.module.css";

// --tag pins the install to the latest release, so the command matches the version on the page (#20).
const INSTALL = `cargo install --locked --git https://github.com/mlg87/abacus --tag ${__RELEASE__.tag}`;

export function Install() {
  return (
    <div className={styles.install}>
      <Mark size={96} />
      <h2>Install abacus.</h2>
      <CopyCommand command={INSTALL} />
      <p>
        Needs Rust 1.88 or later. Cargo puts the binary in <code>~/.cargo/bin</code>.
      </p>
      <div className={styles.needs}>
        <h3>On your PATH</h3>
        <ul>
          <li>
            <code>bd</code>: reads and claims beads. abacus does not start without it. Tested with
            1.2.2.
          </li>
          <li>
            <code>git</code>: worktrees and branches. abacus does not start without it. Tested with
            2.50.1.
          </li>
          <li>
            <code>omp</code>: runs the agents. Change it with <code>--agent-cmd</code>. Tested with
            18.12.3.
          </li>
          <li>
            <code>gh</code>: only when a dispatch creates an issue-linked branch. Tested with
            2.97.0.
          </li>
        </ul>
        <p>Press U in abacus when its bottom bar offers a newer release.</p>
      </div>
      <Button variant="solid" href={__RELEASE__.downloadUrl}>
        Release {__RELEASE__.tag}
      </Button>
    </div>
  );
}
