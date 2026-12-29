import { type FunctionComponent, useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import type { Page, Pages } from "./pages.ts";

// Pinned mode hides scene visuals until this attribute appears, because they are drawn from
// scroll values that only exist once React runs.
function Hydrated({ Component }: { Component: FunctionComponent }) {
  useEffect(() => {
    document.documentElement.dataset.hydrated = "";
  }, []);
  return <Component />;
}

export function startPage(pages: Pages): void {
  const container = document.getElementById("app");
  if (!container) {
    throw new Error("index.html has no #app element");
  }
  // The dev server serves index.html without prerendered markup, so there is nothing to hydrate.
  if (container.childElementCount === 0) {
    createRoot(container).render(<Hydrated Component={pages.home} />);
  } else {
    hydrateRoot(container, <Hydrated Component={pages[container.dataset.page as Page]} />);
  }
}
