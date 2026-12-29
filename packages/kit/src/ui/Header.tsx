import type { ReactNode } from "react";
import styles from "./Header.module.css";

interface HeaderProps {
  // The product's mark and name; links home.
  brand: ReactNode;
  // Links and a call to action.
  children?: ReactNode;
}

// In normal flow above the first scene, so it reads as that sheet's top edge and scrolls away
// with it. Takes --header-bg and --header-ink.
export function Header({ brand, children }: HeaderProps) {
  return (
    <header className={styles.header}>
      <a className={styles.brand} href="/">
        {brand}
      </a>
      <nav className={styles.links}>{children}</nav>
    </header>
  );
}
