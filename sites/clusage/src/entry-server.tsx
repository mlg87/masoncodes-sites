import headlineFont from "@fontsource-variable/baloo-2/files/baloo-2-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: headlineFont,
  meta: {
    url: "https://clusage.masoncod.es/",
    title: "Clusage: Claude usage in your macOS menu bar",
    description:
      "Clusage is a macOS menu bar app that shows your Claude and Codex usage against its limits, and whether your current pace runs out before the reset.",
    themeColor: "#c22e16",
    imageAlt: "The Clusage app icon: colorful felt patches",
    notFoundTitle: "Page not found · Clusage",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "Clusage",
      operatingSystem: "macOS 13 or later",
      applicationCategory: "UtilitiesApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
    },
  },
});
