import headlineFont from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url";
import { createServerEntry } from "@sites/kit/server";
import { PAGES } from "./pages.ts";

export default createServerEntry({
  pages: PAGES,
  preloadFont: headlineFont,
  meta: {
    url: "https://pr-reviewer.masoncod.es/",
    title: "PR Reviewer: GitHub reviewers, pinged in Slack",
    description:
      "PR Reviewer is a GitHub Action that posts a Slack thread @-mentioning a PR's requested reviewers when a label is applied, then posts reviews, pushes, and merges to that thread.",
    themeColor: "#2358ff",
    imageAlt: "The PR Reviewer mark: a blue square with a cream @ sign",
    notFoundTitle: "Page not found · PR Reviewer",
    jsonLd: {
      "@type": "SoftwareApplication",
      name: "PR Reviewer Slack Notify",
      applicationCategory: "DeveloperApplication",
      operatingSystem: "GitHub Actions",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      softwareVersion: __RELEASE__.version,
      downloadUrl: __RELEASE__.downloadUrl,
    },
  },
});
