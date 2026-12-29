import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Hero } from "./Hero.tsx";
import { Owners } from "./Owners.tsx";
import { Quiet } from "./Quiet.tsx";
import { Setup } from "./Setup.tsx";
import { Thread } from "./Thread.tsx";

// The page, top to bottom (#23).
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "blue", length: 1, Component: Hero },
  { id: "thread", block: "paper", length: 3, Component: Thread },
  { id: "owners", block: "night", length: 1.5, Component: Owners },
  { id: "quiet", block: "approved", length: 1.5, Component: Quiet },
  { id: "setup", block: "paper", length: null, Component: Setup },
];
