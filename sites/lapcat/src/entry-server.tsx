import nunitoFont from "@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: nunitoFont,
  meta: {
    url: "https://lapcat.masoncod.es/",
    title: "LapCat: a meeting notetaker for the macOS menu bar",
    description:
      "LapCat is a macOS menu-bar meeting notetaker. It records your microphone and the meeting audio, transcribes on your Mac, and writes notes that cite the transcript. No bot joins the meeting.",
    themeColor: "#fdeedd",
    imageAlt: "The LapCat wordmark beside its app icon: a cat asleep on a laptop, with sound arcs",
    notFoundTitle: "Page not found · LapCat",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "LapCat",
      operatingSystem: "macOS 14.2 or later",
      applicationCategory: "BusinessApplication",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
    },
  },
});
