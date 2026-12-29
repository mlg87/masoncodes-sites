import type { SceneDefinition } from "@sites/kit";
import type { Block } from "../blocks.ts";
import { Appearance } from "./Appearance.tsx";
import { GitHub, GitHubMark } from "./GitHub.tsx";
import { Hero, HeroMark } from "./Hero.tsx";
import { Install, InstallMark } from "./Install.tsx";
import { Outline } from "./Outline.tsx";
import { Skills } from "./Skills.tsx";
import { Split } from "./Split.tsx";
import { Terminal, TerminalMark } from "./Terminal.tsx";
import { Unmark } from "./Unmark.tsx";

// The page, top to bottom (#183). Each scene edits only its own component and stylesheet. The 3D
// mark behind the content (#195) sits only on navy, white, and blue sheets, where its pink and
// coral stand out.
export const SCENES: SceneDefinition<Block>[] = [
  { id: "hero", block: "navy", length: 1, Component: Hero, Backdrop: HeroMark },
  { id: "unmark", block: "pink", length: 1.5, Component: Unmark },
  { id: "github", block: "white", length: 1.5, Component: GitHub, Backdrop: GitHubMark },
  { id: "split", block: "blue", length: 1, Component: Split },
  { id: "outline", block: "coral", length: 1, Component: Outline },
  { id: "terminal", block: "navy", length: 1, Component: Terminal, Backdrop: TerminalMark },
  { id: "skills", block: "pink", length: 1.5, Component: Skills },
  { id: "appearance", block: "white", length: 1, Component: Appearance },
  { id: "install", block: "blue", length: null, Component: Install, Backdrop: InstallMark },
];
