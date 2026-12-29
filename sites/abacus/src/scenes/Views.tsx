import { clamp } from "@sites/kit";
import { AGENT_ROWS, GRAPH_COLUMNS, type View } from "../sample.ts";
import { Glyph, Terminal, TreeRows } from "../ui/Terminal.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Views.module.css";

const ORDER: readonly View[] = ["tree", "graph", "agents"];

// Pinned progress picks one view per third of the scene's scroll range.
function viewAt(p: number): View {
  if (p < 1 / 3) return "tree";
  if (p < 2 / 3) return "graph";
  return "agents";
}

const KEYS = [
  ["1", "tree"],
  ["2", "graph"],
  ["3", "agents"],
  ["?", "help"],
] as const;

const KEY_OF: Record<View, string> = { tree: "1", graph: "2", agents: "3" };

function Graph() {
  return (
    <div className={styles.graph}>
      {GRAPH_COLUMNS.map((column) => (
        <div key={column.map((bead) => bead.id).join()} className={styles.column}>
          {column.map((bead) => (
            <div key={bead.id} className={styles.card}>
              <Glyph glyph={bead.glyph} /> <span className={styles.id}>{bead.id}</span>{" "}
              <span>{bead.title}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Agents() {
  return (
    <div className={styles.agents}>
      <div className={`${styles.row} ${styles.head}`}>
        <span>State</span>
        <span>Bead</span>
        <span>Mode</span>
        <span className={styles.wide}>Started</span>
        <span>Elapsed</span>
        <span className={styles.wide}>Cost</span>
        <span>Activity / RESULT</span>
      </div>
      {AGENT_ROWS.map((run) => (
        <div key={run.bead + run.started} className={styles.row}>
          <span>{run.state}</span>
          <span className={styles.id}>{run.bead}</span>
          <span>{run.mode}</span>
          <span className={styles.wide}>{run.started}</span>
          <span>{run.elapsed}</span>
          <span className={styles.wide}>{run.cost}</span>
          <span>{run.activity}</span>
        </div>
      ))}
    </div>
  );
}

function ViewBody({ view }: { view: View }) {
  if (view === "tree") return <TreeRows />;
  if (view === "graph") return <Graph />;
  return <Agents />;
}

export function Views() {
  // Pinned, one window switches view as the scene scrolls. Static, all three stack so each reads.
  const view = useProgress((p) => viewAt(clamp(p)));

  return (
    <div className={styles.views}>
      <div className={styles.copy}>
        <h2>Tree, graph, agents.</h2>
        <p>
          Press 1, 2, or 3 to switch views. The tree nests each bead under its parent, the graph
          lays beads out in columns by dependency, and the agents view lists every run.
        </p>
      </div>
      <div className={styles.visual} data-scene-visual>
        <Terminal view={view} keys={KEYS} active={KEY_OF[view]}>
          <ViewBody view={view} />
        </Terminal>
      </div>
      <div className={styles.stacked}>
        {ORDER.map((v) => (
          <Terminal key={v} view={v} keys={KEYS} active={KEY_OF[v]}>
            <ViewBody view={v} />
          </Terminal>
        ))}
      </div>
    </div>
  );
}
