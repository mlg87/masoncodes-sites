import headlineFont from "@fontsource-variable/fredoka/files/fredoka-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: headlineFont,
  meta: {
    url: "https://unmark.masoncod.es/",
    title: "Unmark: Markdown, the way GitHub shows it",
    description:
      "Unmark is a lightweight Mac app for reading and editing markdown files, rendered the way GitHub renders them.",
    themeColor: "#02163B",
    imageAlt: "The Unmark logo: a pink and coral hash mark beside the word unmark",
    notFoundTitle: "Page not found · Unmark",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "Unmark",
      operatingSystem: "macOS 14 or later",
      applicationCategory: "DeveloperApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
    },
  },
});
