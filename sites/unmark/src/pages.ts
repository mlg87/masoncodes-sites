import type { Pages } from "@sites/kit";
import { App } from "./App.tsx";
import { NotFound } from "./NotFound.tsx";

export const PAGES: Pages = {
  home: App,
  "not-found": NotFound,
};
