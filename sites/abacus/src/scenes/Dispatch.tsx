import { clamp } from "@sites/kit";
import { beadStatus, DISPATCH_BEADS, pressedKey, type Status } from "../dispatch.ts";
import { Glyph, Terminal } from "../ui/Terminal.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Dispatch.module.css";

const KEYS = [
  ["space", "mark"],
  ["d", "dispatch"],
  ["A", "queue ready"],
  ["D", "decompose"],
] as const;

// The glyph for a bead's state: a marked bead keeps its mark (▪) until its run starts.
function glyphFor(marked: boolean, status: Status) {
  if (status === "running") return "◐";
  if (status === "done") return "✓";
  return marked ? "▪" : "○";
}

export function Dispatch() {
  const t = useProgress((p) => Math.round(100 * clamp(p)) / 100);

  return (
    <div className={styles.dispatch}>
      <div className={styles.copy}>
        <h2>Mark, dispatch, and let the agents work.</h2>
        <p>
          Space marks beads. d dispatches the marked ones, and D decomposes an epic into child
          beads. A queues every ready bead that your filters match. Each run claims its bead first
          and works it in its own git worktree.
        </p>
        <dl className={styles.modes}>
          <div>
            <dt>implement</dt>
            <dd>One bead, one PR.</dd>
          </div>
          <div>
            <dt>resolve</dt>
            <dd>
              An epic with a gh-N ref. The agent implements its children in dependency order and
              opens one PR that closes the issue.
            </dd>
          </div>
          <div>
            <dt>decompose</dt>
            <dd>An epic, via D. It creates the missing child beads and changes no files.</dd>
          </div>
        </dl>
      </div>
      <div className={styles.visual} data-scene-visual>
        <Terminal view="tree" keys={KEYS} active={pressedKey(t)}>
          {DISPATCH_BEADS.map((bead) => {
            const status = beadStatus(bead, t);
            return (
              <div key={bead.id} className={styles.row}>
                <Glyph glyph={glyphFor(bead.marked, status)} />{" "}
                <span className={styles.id}>{bead.id}</span> {bead.title}{" "}
                <span className={styles.muted}>{bead.mode}</span>
                {status === "running" && <span className={styles.running}> ⠋ running</span>}
                {status === "done" && <span className={styles.done}> ✓ succeeded</span>}
              </div>
            );
          })}
        </Terminal>
      </div>
    </div>
  );
}
