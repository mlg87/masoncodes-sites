// The sample repo the mockups show. Its beads are invented for the page; the glyphs, status words,
// and columns come from abacus's TUI (src/ui/tree.rs, graph.rs, agents.rs, theme.rs).

export type View = "tree" | "graph" | "agents";

export const VIEWS: readonly { view: View; key: string; label: string }[] = [
  { view: "tree", key: "1", label: "Tree" },
  { view: "graph", key: "2", label: "Graph" },
  { view: "agents", key: "3", label: "Agents" },
];

export const TREE_ROWS = [
  { glyph: "○", priority: 1, id: "ab-41", title: "Confirm dialog", count: "1/3", depth: 0 },
  { glyph: "✓", priority: 1, id: "ab-42", title: "Show mode per bead", count: "", depth: 1 },
  { glyph: "◐", priority: 1, id: "ab-43", title: "Skip beads in runs", count: "", depth: 1 },
  { glyph: "○", priority: 2, id: "ab-44", title: "Reopen claims", count: "", depth: 1 },
];

export const GRAPH_COLUMNS = [
  [{ glyph: "○", id: "ab-41", title: "Confirm dialog" }],
  [{ glyph: "◐", id: "ab-43", title: "Skip beads in runs" }],
  [{ glyph: "●", id: "ab-46", title: "Ship the release" }],
];

export const AGENT_ROWS = [
  {
    state: "⠋ running",
    bead: "ab-43",
    mode: "implement",
    started: "14:02",
    elapsed: "04:12",
    cost: "$0.42",
    activity: "cargo test",
  },
  {
    state: "✓ succeeded",
    bead: "ab-42",
    mode: "implement",
    started: "13:20",
    elapsed: "02:37",
    cost: "$0.31",
    activity: "RESULT: PR opened",
  },
  {
    state: "✗ failed",
    bead: "ab-44",
    mode: "implement",
    started: "12:48",
    elapsed: "00:55",
    cost: "$0.07",
    activity: "RESULT: test run failed",
  },
];
