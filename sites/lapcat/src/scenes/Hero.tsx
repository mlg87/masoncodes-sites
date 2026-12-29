import { Button } from "@sites/kit";
import { MenuBar } from "../ui/MenuBar.tsx";
import styles from "./Hero.module.css";

const REPO = "https://github.com/mlg87/lapcat";

export function Hero() {
  return (
    <div className={styles.hero}>
      <div data-scene-visual="" className={styles.bar}>
        <MenuBar recording elapsed="0:42" />
      </div>
      <div className={styles.copy}>
        <h1>LapCat</h1>
        <p className={styles.lede}>
          A meeting notetaker for the macOS menu bar. No bot joins the meeting.
        </p>
        <div className={styles.actions}>
          <Button variant="primary" href={__RELEASE__.downloadUrl}>
            Download for macOS
          </Button>
          <Button variant="solid" href={REPO}>
            Source on GitHub
          </Button>
        </div>
        <p className={styles.meta}>
          Latest release LapCat {__RELEASE__.version} · macOS 14.2 or later · Apple silicon and
          Intel
        </p>
      </div>
    </div>
  );
}
