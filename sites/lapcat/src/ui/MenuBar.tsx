import glyph from "../assets/menubar.png?url";
import styles from "./MenuBar.module.css";

// The menu-bar glyph is a black template image, so a CSS mask takes the bar's color: ink when
// idle, the warm signal while recording (#11).
export function CatGlyph({ recording = false }: { recording?: boolean }) {
  const mask = { maskImage: `url(${glyph})`, WebkitMaskImage: `url(${glyph})` };
  return (
    <span
      className={styles.glyph}
      data-recording={recording || undefined}
      style={mask}
      role="img"
      aria-label={recording ? "LapCat is recording" : "LapCat is idle"}
    />
  );
}

// A sample menu bar. The elapsed time and clock are illustrative, not measured.
export function MenuBar({ recording = false, elapsed }: { recording?: boolean; elapsed?: string }) {
  return (
    <div className={styles.bar}>
      {recording && elapsed ? (
        <span className={styles.status}>
          <span className={styles.dot} aria-hidden="true" />
          Recording {elapsed}
        </span>
      ) : null}
      <CatGlyph recording={recording} />
      <span>9:41 AM</span>
    </div>
  );
}
