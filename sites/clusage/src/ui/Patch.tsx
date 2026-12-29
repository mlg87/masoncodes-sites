import type { ReactNode } from "react";
import type { Block } from "../blocks.ts";
import styles from "./Patch.module.css";

interface PatchProps {
  color: Block;
  className?: string;
  children: ReactNode;
}

// A stitched felt card, after the patches on the app icon.
export function Patch({ color, className, children }: PatchProps) {
  return (
    <div className={[styles.patch, className].filter(Boolean).join(" ")} data-block={color}>
      {children}
    </div>
  );
}
