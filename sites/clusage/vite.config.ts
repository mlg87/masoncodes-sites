import { siteConfig } from "@sites/kit/vite";
import { defineConfig } from "vite";

export default defineConfig(() =>
  siteConfig({ repo: "mlg87/lcj", asset: /^ClusageMenubar-.+\.dmg$/ }),
);
