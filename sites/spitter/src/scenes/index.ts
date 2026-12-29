import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Hero } from "./Hero.tsx";
import { Hold } from "./Hold.tsx";
import { Install } from "./Install.tsx";
import { Keys } from "./Keys.tsx";
import { MenuStates } from "./MenuStates.tsx";
import { Privacy } from "./Privacy.tsx";

// Hero and Hold are pinned for a scroll range; the rest read as normal sections. Block colors
// alternate so each scene is a distinct band (#17).
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "navy", length: 1, Component: Hero },
  { id: "hold", block: "paper", length: 2, Component: Hold },
  { id: "menubar", block: "slate", length: null, Component: MenuStates },
  { id: "privacy", block: "pink", length: null, Component: Privacy },
  { id: "keys", block: "navy", length: null, Component: Keys },
  { id: "install", block: "paper", length: null, Component: Install },
];
