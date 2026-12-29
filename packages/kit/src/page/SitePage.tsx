import { MotionConfig } from "motion/react";
import type { FunctionComponent, ReactNode } from "react";
import { Scene } from "../scene/Scene.tsx";

export interface SceneDefinition<Block extends string = string> {
  id: string;
  block: Block;
  // Screens of scroll the scene owns while pinned; null for an ordinary block.
  length: number | null;
  Component: FunctionComponent;
  // Decoration behind the content, clipped at the sheet's edges.
  Backdrop?: FunctionComponent;
}

interface SitePageProps {
  // The page, top to bottom.
  scenes: SceneDefinition[];
  header?: ReactNode;
  footer?: ReactNode;
  // Fixed elements such as a FloatingAction. First in the tab order: a fixed element takes focus
  // without scrolling, whereas tabbing to the header first would scroll the page back to the top.
  floating?: ReactNode;
}

export function SitePage({ scenes, header, footer, floating }: SitePageProps) {
  return (
    <MotionConfig reducedMotion="user">
      {floating}
      {header}
      <main>
        {scenes.map(({ id, block, length, Component, Backdrop }, index) => (
          <Scene
            key={id}
            id={id}
            block={block}
            length={length}
            index={index}
            backdrop={Backdrop && <Backdrop />}
          >
            <Component />
          </Scene>
        ))}
      </main>
      {footer}
    </MotionConfig>
  );
}
