import monoFont from "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: monoFont,
  meta: {
    url: "https://abacus.masoncod.es/",
    title: "abacus: a terminal UI for beads that dispatches omp agents",
    description:
      "abacus is a terminal UI for a beads graph that dispatches omp agents onto beads. Install it with cargo.",
    themeColor: "#0B0A10",
    imageAlt: "The abacus logo: a bar shaded from coral to cyan, with beads on a rod",
    notFoundTitle: "Page not found · abacus",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "abacus",
      applicationCategory: "DeveloperApplication",
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
    },
  },
});
