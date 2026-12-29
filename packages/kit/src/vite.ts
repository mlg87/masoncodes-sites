import react from "@vitejs/plugin-react";
import type { Plugin, UserConfig } from "vite";
import type { ViteUserConfig } from "vitest/config";
import { fetchLatestRelease, type Release } from "./release.ts";

// Picks pinned scenes before first paint, so the sheet layout never jumps. The prerendered HTML
// never has the attribute, so without JavaScript every visitor gets the static layout. The query
// is the one useMotionMode follows.
const MOTION_SCRIPT = `<script>if(matchMedia("(min-width: 900px) and (prefers-reduced-motion: no-preference)").matches){document.documentElement.dataset.motion="pinned"}</script>`;

function motionScript(): Plugin {
  return {
    name: "site-motion-script",
    transformIndexHtml: (html) =>
      html.replace("<!--app-head-->", `${MOTION_SCRIPT}<!--app-head-->`),
  };
}

// The linked kit must use the site's one copy of each, or hooks and Motion's context break.
const SINGLETONS = ["react", "react-dom", "motion"];

interface ReleaseSource {
  // "owner/name" on GitHub.
  repo: string;
  // The download the page links to; omit for products released as tags only.
  asset?: RegExp;
}

// Looked up on every build, and a failed lookup fails it: a site must never ship a dead download.
export async function siteConfig({ repo, asset }: ReleaseSource): Promise<UserConfig> {
  const release = await fetchLatestRelease(repo, asset);
  return {
    plugins: [react(), motionScript()],
    resolve: { dedupe: SINGLETONS },
    define: { __RELEASE__: JSON.stringify(release) },
  };
}

// A fixed release so tests never touch the network, unlike siteConfig().
export function siteTestConfig(release: Partial<Release> = {}): ViteUserConfig {
  const fixed: Release = {
    version: "0.0.0",
    tag: "v0.0.0",
    downloadUrl: "https://example.invalid/download",
    ...release,
  };
  return {
    plugins: [react()],
    resolve: { dedupe: SINGLETONS },
    define: { __RELEASE__: JSON.stringify(fixed) },
    test: { include: ["test/**/*.test.ts"] },
  };
}
