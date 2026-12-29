import { renderToString } from "react-dom/server";
import type { Page, Pages } from "./pages.ts";

export type { Page, Pages } from "./pages.ts";

export interface SiteMeta {
  // The canonical address, with its trailing slash.
  url: string;
  title: string;
  description: string;
  themeColor: string;
  // Describes /og.png.
  imageAlt: string;
  notFoundTitle: string;
  // Structured data about the product, on the home page only. "@context" and "url" are added.
  jsonLd: Record<string, unknown>;
}

interface ServerEntryOptions {
  pages: Pages;
  meta: SiteMeta;
  // The woff2 URL of the headline font: without the preload the browser finds it only once the
  // stylesheet is parsed, and the headline reflows when it swaps in.
  preloadFont?: string;
}

// What a site's entry-server default-exports, and site-prerender writes into dist/.
export interface ServerEntry {
  render(page: Page): string;
  // The tags each page adds to <head>.
  head(page: Page): string;
  // Extra files at the site's root.
  files(): Record<string, string>;
}

const escapeText = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function createServerEntry({ pages, meta, preloadFont }: ServerEntryOptions): ServerEntry {
  const preload = preloadFont
    ? `<link rel="preload" href="${preloadFont}" as="font" type="font/woff2" crossorigin />`
    : "";
  const icons = [
    `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />`,
    `<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png" />`,
  ].join("");
  const meta_ = (key: "name" | "property", name: string, content: string) =>
    `<meta ${key}="${name}" content="${escapeText(content)}" />`;
  const shared = (title: string) =>
    `<title>${escapeText(title)}</title>${meta_("name", "theme-color", meta.themeColor)}${icons}${preload}`;

  return {
    render(page) {
      const Component = pages[page];
      return renderToString(<Component />);
    },
    head(page) {
      if (page === "not-found") {
        return `${shared(meta.notFoundTitle)}${meta_("name", "robots", "noindex")}`;
      }
      const image = `${meta.url}og.png`;
      // Escaping "<" keeps a "</script>" anywhere in the data from closing the tag early.
      const jsonLd = JSON.stringify({
        "@context": "https://schema.org",
        ...meta.jsonLd,
        url: meta.url,
      }).replace(/</g, "\\u003c");
      return [
        shared(meta.title),
        meta_("name", "description", meta.description),
        `<link rel="canonical" href="${meta.url}" />`,
        meta_("property", "og:type", "website"),
        meta_("property", "og:url", meta.url),
        meta_("property", "og:title", meta.title),
        meta_("property", "og:description", meta.description),
        meta_("property", "og:image", image),
        meta_("property", "og:image:width", "1200"),
        meta_("property", "og:image:height", "630"),
        meta_("property", "og:image:alt", meta.imageAlt),
        meta_("name", "twitter:card", "summary_large_image"),
        `<script type="application/ld+json">${jsonLd}</script>`,
      ].join("");
    },
    files: () => ({
      "robots.txt": `User-agent: *\nAllow: /\n\nSitemap: ${meta.url}sitemap.xml\n`,
      "sitemap.xml": `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${meta.url}</loc>\n  </url>\n</urlset>\n`,
    }),
  };
}
