import { AnimatePresence, motion, type Transition, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Button } from "./Button.tsx";
import styles from "./FloatingAction.module.css";

interface FloatingActionProps {
  href: string;
  label: string;
  // Ids of the sections that already show this action; it hides while any is on screen. Pass the
  // same array on every render.
  hideOver: readonly string[];
}

// Keeps the page's main action within reach while the visitor scrolls through the scenes. It
// starts hidden, so the prerendered HTML never has it; the observer's first report shows it if the
// page loads part-way down.
export function FloatingAction({ href, label, hideOver }: FloatingActionProps) {
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScreen = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          onScreen.add(entry.target);
        } else {
          onScreen.delete(entry.target);
        }
      }
      setVisible(onScreen.size === 0);
    });
    for (const id of hideOver) {
      const section = document.getElementById(id);
      if (section) {
        observer.observe(section);
      }
    }
    return () => observer.disconnect();
  }, [hideOver]);

  // With "Reduce motion" on, it appears and disappears at once: even a fade is movement.
  const transition: Transition = reduce
    ? { duration: 0 }
    : { type: "spring", stiffness: 400, damping: 30 };
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className={styles.floating}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={transition}
        >
          <Button className={styles.button} size="small" href={href}>
            {label}
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
