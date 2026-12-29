import { Button, CopyCommand, clamp } from "@sites/kit";
import { MenuBar, SAMPLE, UsageGrid } from "../ui/MenuBar.tsx";
import { useProgress } from "../useProgress.ts";
import styles from "./Hero.module.css";

// The gauges open a tenth full, so the page never loads showing zeros, and are full by 0.8.
const filled = (progress: number) => Math.round(10 + 90 * clamp(progress / 0.8));

export function Hero() {
  const percent = useProgress(filled);
  const at = (used: number) => Math.round((used * percent) / 100);
  const usage = { session: at(SAMPLE.session), weekly: at(SAMPLE.weekly), fable: at(SAMPLE.fable) };

  return (
    <div className={styles.hero}>
      <h1 className={styles.title}>Claude usage in your macOS menu bar.</h1>
      <p className={styles.lede}>
        Clusage draws your 5-hour, weekly, and Fable limits as tiny gauges beside the clock, so you
        know what is left without opening anything.
      </p>
      <div className={styles.stage} data-scene-visual="">
        <MenuBar
          label={`Clusage in the menu bar: 5-hour limit ${usage.session}% used, weekly ${usage.weekly}%, Fable ${usage.fable}%`}
        >
          <UsageGrid {...usage} />
        </MenuBar>
      </div>
      <div className={styles.actions}>
        <Button href={__RELEASE__.downloadUrl}>Download for macOS</Button>
        <CopyCommand command="brew install --cask mlg87/tap/clusage-menubar" />
      </div>
      <p className={styles.requirements}>Version {__RELEASE__.version} · macOS 13 or later</p>
    </div>
  );
}
