import { siteConfig } from "@sites/kit/vite";
import { defineConfig } from "vite";

// No asset: the v0.1.7 release has no LapCat-*-universal.zip (its release-assets run failed), so
// downloads go to the release page, which lists the zip once it is attached (#11).
export default defineConfig(() => siteConfig({ repo: "mlg87/lapcat" }));
