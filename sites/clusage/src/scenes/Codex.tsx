import { clamp, stagger } from "@sites/kit";
import { Bar } from "../ui/Bar.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Codex.module.css";

// The dropdown screenshot's sample numbers. Gaps are days without a Codex session.
const DAILY = [
  5, 12, 10, 2, 0, 9, 15, 17, 13, 8, 2, 0, 11, 16, 18.6, 12, 7, 0, 2, 8, 9, 7, 5, 10, 12, 2, 0, 15,
  15.5, 6.4,
];
const PEAK = Math.max(...DAILY);
const TILES = [
  ["Today", "$6.40", "2.1M tokens"],
  ["7 days", "$58.2", "21.4M tokens"],
  ["30 days", "$231", "96.8M tokens"],
  ["This month", "$172", "70.1M tokens"],
];
const MODELS = [
  ["gpt-5.6-sol", 100, "$41.8"],
  ["gpt-5.6-luna", 22, "$9.20"],
  ["codex-auto-review", 17, "$7.20"],
] as const;

export function Codex() {
  const t = useProgress((progress) => Math.round(100 * clamp(progress / 0.7))) / 100;

  return (
    <div className={styles.codex}>
      <div>
        <h2>Codex too.</h2>
        <p className={styles.lede}>
          If the Codex CLI is installed, Clusage adds a Codex column and card: your monthly limit,
          or the 5-hour and weekly limits on Plus and Pro, with cost estimates from your local
          session logs. The Claude card gets the same costs from Claude Code's logs.
        </p>
        <p className={styles.note}>Sample numbers. Costs are API-equivalent estimates.</p>
      </div>
      <div className={styles.panel} data-scene-visual="">
        <p className={styles.row}>
          <span>
            <b>Monthly credits</b> <span className={styles.muted}>2,480 / 4,000</span>
          </span>
          <span>
            <b>62%</b> <span className={styles.muted}>used</span>
          </span>
        </p>
        <Bar used={Math.round(62 * t)} expected={70} tone="panel" className={styles.gauge} />
        <dl className={styles.tiles}>
          {TILES.map(([label, cost, tokens]) => (
            <div key={label}>
              <dt className={styles.muted}>{label}</dt>
              <dd>
                <b className={styles.cost}>{cost}</b>
                <span className={styles.muted}>{tokens}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.row}>
          <b>Daily cost</b>
          <span className={styles.muted}>last 30 days</span>
        </p>
        <div className={styles.chart} role="img" aria-label="Daily cost over the last 30 days">
          {DAILY.map((cost, day) => (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: the days never reorder.
              key={day}
              className={styles.day}
              data-today={day === DAILY.length - 1 || undefined}
              style={{ height: `${(100 * cost * stagger(t, day, DAILY.length, 0.9)) / PEAK}%` }}
            />
          ))}
        </div>
        <p className={styles.row}>
          <b>Top models</b>
          <span className={styles.muted}>last 7 days</span>
        </p>
        <ul className={styles.models}>
          {MODELS.map(([model, share, cost]) => (
            <li key={model}>
              <span>{model}</span>
              <Bar used={Math.round(share * t)} tone="share" />
              <span className={styles.muted}>{cost}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
