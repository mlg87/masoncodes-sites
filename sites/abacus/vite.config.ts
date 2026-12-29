import { siteConfig } from "@sites/kit/vite";
import { defineConfig } from "vite";

// abacus has no binary asset: its releases are tags, so the download link is the release page.
export default defineConfig(() => siteConfig({ repo: "mlg87/abacus" }));
