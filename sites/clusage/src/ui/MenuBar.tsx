// The three menu bar layouts, recreated from the app (mlg87/lcj, clusage-menubar/README.md) with
// the same sample numbers as its dropdown screenshot.
import type { ReactNode } from "react";
import { Bar } from "./Bar.tsx";
import styles from "./MenuBar.module.css";

export function MenuBar({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.bar} role="img" aria-label={label}>
      {children}
    </div>
  );
}

export interface Usage {
  session: number;
  weekly: number;
  fable: number;
}

export const SAMPLE: Usage = { session: 38, weekly: 54, fable: 71 };

export function UsageGrid({ session, weekly, fable }: Usage) {
  return (
    <div className={styles.grid}>
      <div className={styles.column}>
        <Cell label="5H" used={session} />
        <span className={styles.label}>RESETS</span>
        <span className={styles.wide}>1:04 PM</span>
      </div>
      <span className={styles.rule} />
      <div className={styles.column}>
        <Cell label="WK" used={weekly} />
        <Cell label="F" used={fable} />
      </div>
    </div>
  );
}

function Cell({ label, used }: { label: string; used: number }) {
  return (
    <>
      <span className={styles.label}>{label}</span>
      <Bar used={used} tone="menu" className={styles.gauge} />
      <span className={styles.value}>{used}%</span>
    </>
  );
}

export function RemainingCapacity() {
  return (
    <div className={styles.capacity}>
      <span aria-hidden="true">✻</span>
      <div className={styles.rows}>
        <CapacityRow label="5h" used={SAMPLE.session} reset="2h40m" />
        <CapacityRow label="Wk(F)" used={SAMPLE.fable} reset="2d6h" />
      </div>
    </div>
  );
}

function CapacityRow({ label, used, reset }: { label: string; used: number; reset: string }) {
  return (
    <>
      <span className={styles.label}>{label}</span>
      <Bar used={used} show="left" tone="capacity" className={styles.gauge} />
      <span className={styles.value}>{100 - used}% left</span>
      <span className={styles.muted}>↻{reset}</span>
    </>
  );
}

export function CenterDash() {
  return (
    <div className={styles.dash}>
      <span className={styles.name}>GPT</span>
      <Track weekly={62} />
      <span>MO62 · 7D$58.2</span>
      <span className={styles.muted}>↻9d3h</span>
      <span className={styles.name}>CLD</span>
      <Track weekly={SAMPLE.weekly} fiveHour={SAMPLE.session} />
      <span>
        W{SAMPLE.weekly} · H{SAMPLE.session}
      </span>
      <span className={styles.muted}>↻2h40m</span>
    </div>
  );
}

// Solid fill is weekly use; the dashes over it are five-hour use, cut out where they cross it.
function Track({ weekly, fiveHour }: { weekly: number; fiveHour?: number }) {
  return (
    <span className={styles.track} aria-hidden="true">
      <span className={styles.solid} style={{ width: `${weekly}%` }} />
      {fiveHour !== undefined && (
        <span className={styles.dashes} style={{ width: `${fiveHour}%` }} />
      )}
    </span>
  );
}
