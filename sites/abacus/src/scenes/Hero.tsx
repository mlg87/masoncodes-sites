import { Button } from "@sites/kit";
import { Mark } from "../ui/Mark.tsx";
import { Terminal, TreeRows } from "../ui/Terminal.tsx";
import styles from "./Hero.module.css";

const KEYS = [
  ["1", "tree"],
  ["2", "graph"],
  ["3", "agents"],
  ["?", "help"],
] as const;

export function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.copy}>
        <Mark
          size={96}
          alt="The abacus logo: a bar shaded from coral to cyan, with beads on a rod"
        />
        <h1>A terminal UI for a beads graph that dispatches omp agents onto beads.</h1>
        <p>
          abacus shows every bead in a repo, with its parent and child hierarchy, its blocks edges,
          and whether it is ready. One key queues headless omp runs that work beads in their own git
          worktrees.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" href="#install">
            Install abacus
          </Button>
          <p className={styles.meta}>Latest release {__RELEASE__.tag} · Rust 1.88 or later</p>
        </div>
      </div>
      <Terminal view="tree" keys={KEYS} className={styles.window}>
        <TreeRows />
      </Terminal>
    </div>
  );
}
