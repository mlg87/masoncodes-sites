import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Dispatch } from "./Dispatch.tsx";
import { Hero } from "./Hero.tsx";
import { Install } from "./Install.tsx";
import { Ready } from "./Ready.tsx";
import { Views } from "./Views.tsx";

// The page, top to bottom. Views, dispatch, and ready are pinned on wide screens; hero and install
// are plain flow.
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "night", length: null, Component: Hero },
  { id: "views", block: "violet", length: 2, Component: Views },
  { id: "dispatch", block: "magenta", length: 2, Component: Dispatch },
  { id: "ready", block: "cyan", length: 1.5, Component: Ready },
  { id: "install", block: "coral", length: null, Component: Install },
];
