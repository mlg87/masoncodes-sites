import type { FunctionComponent } from "react";

// Shared by the server render and client hydration, keyed by #app's data-page.
export interface Pages {
  home: FunctionComponent;
  "not-found": FunctionComponent;
}

export type Page = keyof Pages;
