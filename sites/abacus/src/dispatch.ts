// The dispatch mockup's beads and their timing. The beads are invented for the page; the mode
// names, run states, and key meanings come from abacus's README and src/model.rs, not from a run.

export type Mode = "implement" | "decompose";
export type Status = "ready" | "running" | "done";
export type Key = "space" | "d" | "A" | "D";

export interface SampleBead {
  id: string;
  title: string;
  mode: Mode;
  marked: boolean;
  // Progress at which the bead's run starts and ends. A run that never ends stays running.
  start: number;
  end: number;
}

export const DISPATCH_BEADS: readonly SampleBead[] = [
  { id: "ab-21", title: "Confirm dialog", mode: "implement", marked: true, start: 0.2, end: 0.6 },
  {
    id: "ab-22",
    title: "Show mode per bead",
    mode: "implement",
    marked: true,
    start: 0.2,
    end: 0.8,
  },
  {
    id: "ab-23",
    title: "Skip beads in runs",
    mode: "implement",
    marked: false,
    start: 0.5,
    end: 0.9,
  },
  {
    id: "ab-24",
    title: "Decompose the epic",
    mode: "decompose",
    marked: false,
    start: 0.8,
    end: 2,
  },
];

export function beadStatus(bead: SampleBead, t: number): Status {
  if (t < bead.start) return "ready";
  return t < bead.end ? "running" : "done";
}

// The key the mockup shows as pressed at progress t, in the order the page introduces them.
export function pressedKey(t: number): Key {
  if (t < 0.2) return "space";
  if (t < 0.5) return "d";
  if (t < 0.8) return "A";
  return "D";
}
