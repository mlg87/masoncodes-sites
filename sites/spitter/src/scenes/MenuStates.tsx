import { MENU_STATES } from "../facts.ts";
import { MenuBarGlyph } from "../ui/MenuBarGlyph.tsx";
import styles from "./MenuStates.module.css";

export function MenuStates() {
  return (
    <div className={styles.states}>
      <h2>The menu bar tells you.</h2>
      <p className={styles.lede}>
        The mark is always the same speech bubble. Only its color changes, so you can read the state
        out of the corner of your eye.
      </p>
      <ul className={styles.list}>
        {MENU_STATES.map((state) => (
          <li key={state.id} className={styles.row}>
            <span className={styles.mark}>
              <MenuBarGlyph color={state.color} cut="#232941" size={32} />
            </span>
            <h3>
              {state.name}
              {state.flashes && <span className={styles.flash}>flashes</span>}
            </h3>
            <p>{state.meaning}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
