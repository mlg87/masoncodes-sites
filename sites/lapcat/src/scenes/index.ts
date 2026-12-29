import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Ask } from "./Ask.tsx";
import { Hero } from "./Hero.tsx";
import { Install } from "./Install.tsx";
import { Notes } from "./Notes.tsx";
import { Notices } from "./Notices.tsx";
import { Sides } from "./Sides.tsx";
import { Take } from "./Take.tsx";

// The page, top to bottom (#11).
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "paper", length: 1, Component: Hero },
  { id: "detect", block: "mist", length: 1.5, Component: Notices },
  { id: "transcript", block: "ink", length: 2, Component: Sides },
  { id: "notes", block: "sand", length: 2, Component: Notes },
  { id: "chat", block: "paper", length: 1.5, Component: Ask },
  { id: "export", block: "mist", length: 1, Component: Take },
  { id: "install", block: "ink", length: null, Component: Install },
];
