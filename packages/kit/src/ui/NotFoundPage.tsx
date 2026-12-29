import type { ReactNode } from "react";
import { Scene } from "../scene/Scene.tsx";
import styles from "./NotFoundPage.module.css";

interface NotFoundPageProps {
  block: string;
  footer?: ReactNode;
  // A heading, a line, and a link home.
  children: ReactNode;
}

// A single unpinned sheet, a window tall, so the 404 page reads as the same poster as the home
// page. It sits in a Scene so headings that read useScene() work here too.
export function NotFoundPage({ block, footer, children }: NotFoundPageProps) {
  return (
    <>
      <main>
        <Scene id="not-found" block={block} length={null} index={0}>
          <div className={styles.notFound}>{children}</div>
        </Scene>
      </main>
      {footer}
    </>
  );
}
