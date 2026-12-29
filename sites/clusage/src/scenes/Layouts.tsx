import { useMotionMode } from "@sites/kit";
import type { ReactNode } from "react";
import { CenterDash, MenuBar, RemainingCapacity, SAMPLE, UsageGrid } from "../ui/MenuBar.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Layouts.module.css";

interface Layout {
  name: string;
  text: string;
  label: string;
  content: ReactNode;
}

const LAYOUTS: Layout[] = [
  {
    name: "Usage Grid",
    text: "Percent used for each limit, and when the 5-hour window resets. The default.",
    label: "Usage Grid layout: 5-hour 38% used, resets 1:04 PM, weekly 54%, Fable 71%",
    content: <UsageGrid {...SAMPLE} />,
  },
  {
    name: "Remaining Capacity",
    text: "How much room is left, and how long until you get more. Bars drain, then turn amber and red.",
    label: "Remaining Capacity layout: 62% of the 5-hour limit and 29% of the Fable week left",
    content: <RemainingCapacity />,
  },
  {
    name: "Center Dash",
    text: "One long track per provider: the solid fill is weekly use, the dashes are five-hour use.",
    label: "Center Dash layout: Claude at 54% of the week and 38% of five hours, Codex at 62%",
    content: <CenterDash />,
  },
];

export function Layouts() {
  const pinned = useMotionMode() === "pinned";
  const active = useProgress((progress) => Math.min(2, Math.floor(progress * LAYOUTS.length)));

  return (
    <div className={styles.layouts}>
      <h2>Three ways to read it.</h2>
      <ul className={styles.list} data-pinned={pinned || undefined}>
        {LAYOUTS.map(({ name, text, label, content }, index) => (
          <li
            key={name}
            className={styles.item}
            data-active={!pinned || index === active || undefined}
          >
            <h3 className={styles.name}>{name}</h3>
            <p className={styles.text}>{text}</p>
            <div className={styles.stage}>
              <MenuBar label={label}>{content}</MenuBar>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
