import { siteConfig } from "@sites/kit/vite";
import { defineConfig } from "vite";

// Spitter ships a tarball that install.sh fetches, not a DMG, so the release page is the download
// target (#17).
export default defineConfig(() => siteConfig({ repo: "mlg87/spitter" }));
