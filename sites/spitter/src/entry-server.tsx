import headlineFont from "@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: headlineFont,
  meta: {
    url: "https://spitter.masoncod.es/",
    title: "Spitter: local dictation for macOS",
    description:
      "Spitter is local dictation for macOS in the menu bar. Hold a hotkey, talk, and let go; the text lands at your cursor, transcribed on your Mac.",
    themeColor: "#151a2e",
    imageAlt: "The Spitter app icon: a white speech bubble with a pink waveform on navy",
    notFoundTitle: "Page not found · Spitter",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "Spitter",
      operatingSystem: "macOS 13 or later",
      applicationCategory: "UtilitiesApplication",
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
      codeRepository: "https://github.com/mlg87/spitter",
    },
  },
});
