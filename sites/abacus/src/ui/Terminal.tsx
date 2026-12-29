import type { ReactNode } from "react";
import { TREE_ROWS, VIEWS, type View } from "../sample.ts";
import styles from "./Terminal.module.css";

// A window in abacus's TUI layout: the top bar with its view tabs, the body, and the key hints.
// Its text is real text, so it reads in static mode and in the prerendered HTML.
export function Terminal({
  view,
  keys = [],
  active,
  children,
  className,
}: {
  view?: View;
  keys?: readonly (readonly [string, string])[];
  active?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={[styles.terminal, className].filter(Boolean).join(" ")}>
      <div className={styles.top}>
        <span className={styles.word}>abacus</span>
        <span className={styles.muted}>v{__RELEASE__.version}</span>
        <span className={styles.muted}>sample repo</span>
        {view !== undefined && (
          <span className={styles.tabs}>
            {VIEWS.map((tab) => (
              <span key={tab.view} className={tab.view === view ? styles.active : styles.tab}>
                [{tab.key} {tab.label}]
              </span>
            ))}
          </span>
        )}
      </div>
      <div className={styles.body}>{children}</div>
      <div className={styles.bottom}>
        {keys.map(([key, label]) => (
          <span key={key} className={key === active ? styles.keyActive : styles.key}>
            <b>{key}</b> {label}
          </span>
        ))}
      </div>
    </div>
  );
}

// The status glyphs of `bd graph`, colored as abacus colors them (#20).
const GLYPH_CLASS: Record<string, string | undefined> = {
  "○": styles.ready,
  "●": styles.blocked,
  "◐": styles.running,
  "✓": styles.done,
  "✗": styles.blocked,
};

export function Glyph({ glyph }: { glyph: string }) {
  return <span className={GLYPH_CLASS[glyph]}>{glyph}</span>;
}

// The tree view's rows: a glyph, the priority, the bead id, its title, and a closed/total count on
// an epic.
export function TreeRows() {
  return (
    <>
      {TREE_ROWS.map((row) => (
        <div key={row.id} className={styles.row} style={{ paddingLeft: `${row.depth * 2}ch` }}>
          <Glyph glyph={row.glyph} /> <span className={styles.prio}>P{row.priority}</span>{" "}
          <span className={styles.id}>{row.id}</span> {row.title}
          {row.count && <span className={styles.muted}> [{row.count}]</span>}
        </div>
      ))}
    </>
  );
}
