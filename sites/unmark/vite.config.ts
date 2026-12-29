import { siteConfig } from "@sites/kit/vite";
import { defineConfig } from "vite";

export default defineConfig(() => siteConfig({ repo: "mlg87/unmark", asset: /^Unmark-.+\.dmg$/ }));
