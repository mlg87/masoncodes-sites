import type { ReactNode } from "react";
import styles from "./Footer.module.css";

interface FooterProps {
  wordmark: ReactNode;
  links: { label: string; href: string }[];
  // The license and copyright line.
  legal: ReactNode;
}

// Takes --footer-bg and --footer-ink.
export function Footer({ wordmark, links, legal }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.wordmark}>{wordmark}</span>
        <nav className={styles.links}>
          {links.map(({ label, href }) => (
            <a key={href} className={styles.link} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <p className={styles.legal}>{legal}</p>
      </div>
    </footer>
  );
}
