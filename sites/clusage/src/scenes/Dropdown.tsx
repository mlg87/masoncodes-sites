import { imageSet, useMotionMode } from "@sites/kit";
import { useProgress } from "../useProgress.ts";
import styles from "./Dropdown.module.css";

const images = imageSet(
  import.meta.glob<string>("../assets/generated/dropdown*", { eager: true, import: "default" }),
);
const WIDTHS = [604, 1208];
const SIZES = "(min-width: 900px) 540px, 100vw";

// `x` and `y` are percentages of the screenshot, which the light and dark renders share.
const CALLOUTS = [
  {
    title: "Reset times",
    text: "Every limit says when it resets, as a countdown and a clock time.",
    x: 3,
    y: 12.3,
  },
  {
    title: "Reserve",
    text: "“In reserve” means you are spending slower than an even burn would.",
    x: 66,
    y: 18.6,
  },
  {
    title: "Pace warning",
    text: "“Runs out in 1d 22h” means your average rate empties the limit before it resets.",
    x: 66,
    y: 25,
  },
];

export function Dropdown() {
  const pinned = useMotionMode() === "pinned";
  const active = useProgress((progress) => Math.min(2, Math.floor(progress * CALLOUTS.length)));
  const shown = (index: number) => !pinned || index === active || undefined;

  return (
    <div className={styles.dropdown}>
      <div className={styles.copy}>
        <h2>Open it for the whole picture.</h2>
        <ol className={styles.callouts}>
          {CALLOUTS.map(({ title, text }, index) => (
            <li key={title} className={styles.callout} data-active={shown(index)}>
              <span className={styles.number} aria-hidden="true">
                {index + 1}
              </span>
              <p>
                <b>{title}.</b> {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
      <figure className={styles.figure}>
        <picture>
          {(["dropdown-dark", "dropdown"] as const).flatMap((name) =>
            (["avif", "webp"] as const).map((format) => (
              <source
                key={`${name}.${format}`}
                media={name === "dropdown-dark" ? "(prefers-color-scheme: dark)" : undefined}
                type={`image/${format}`}
                srcSet={images.srcSet(name, WIDTHS, format)}
                sizes={SIZES}
              />
            )),
          )}
          <img
            className={styles.shot}
            src={images.file("dropdown-1208.png")}
            width={1208}
            height={1814}
            loading="lazy"
            decoding="async"
            alt="The Clusage dropdown: a Claude card with Session, Weekly, and Fable meters, each with a pace marker, reset time, and pace verdict; a Codex card with monthly credits, cost tiles, a daily cost chart, and top models; then the menu's actions and settings"
          />
        </picture>
        {CALLOUTS.map(({ title, x, y }, index) => (
          <span
            key={title}
            className={styles.marker}
            data-active={shown(index)}
            style={{ left: `${x}%`, top: `${y}%` }}
            aria-hidden="true"
          >
            {index + 1}
          </span>
        ))}
      </figure>
    </div>
  );
}
