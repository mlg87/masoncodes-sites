import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Codex } from "./Codex.tsx";
import { Dropdown } from "./Dropdown.tsx";
import { Hero } from "./Hero.tsx";
import { Install } from "./Install.tsx";
import { Layouts } from "./Layouts.tsx";
import { Pace } from "./Pace.tsx";
import { Setup } from "./Setup.tsx";

// The page, top to bottom (#14).
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "tomato", length: 1, Component: Hero },
  { id: "layouts", block: "cream", length: 2, Component: Layouts },
  { id: "pace", block: "teal", length: 1.5, Component: Pace },
  { id: "dropdown", block: "pink", length: 1.5, Component: Dropdown },
  { id: "codex", block: "navy", length: 1, Component: Codex },
  { id: "setup", block: "sky", length: 1, Component: Setup },
  { id: "install", block: "tomato", length: null, Component: Install },
];
