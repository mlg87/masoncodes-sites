import styles from "./Keys.module.css";

// Each card restates a README behavior. Wording follows the README so nothing extra is promised (#17).
const CARDS = [
  {
    title: "Hold to talk",
    body: "The default. Hold the hotkey, speak, and release. Pressing another key mid-hold cancels, so Fn with an arrow key still works.",
  },
  {
    title: "Press to toggle",
    body: "Press once to start and again to stop. The menu offers Start and Stop Dictation too.",
  },
  {
    title: "Any hotkey",
    body: "Choose a lone modifier, such as Right ⌥, or a combination, such as ⌃⌥Space. Esc cancels the change. A combination also reaches the app in front.",
  },
  {
    title: "Quarter-second taps cancel",
    body: "A release within a quarter second is an accidental tap and cancels.",
  },
  {
    title: "Five-minute limit",
    body: "Recording stops by itself after five minutes, so a stuck key cannot record forever.",
  },
  {
    title: "Clipboard restored",
    body: "Spitter pastes into the focused field, then puts your previous clipboard back half a second later.",
  },
];

export function Keys() {
  return (
    <div className={styles.keys}>
      <h2>Your key, your way.</h2>
      <ul className={styles.grid}>
        {CARDS.map((card) => (
          <li key={card.title} className={styles.card}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
