import { siteTestConfig } from "@sites/kit/vite";
import { defineConfig } from "vitest/config";

export default defineConfig(
  siteTestConfig({ downloadUrl: "https://example.invalid/Unmark-0.0.0.dmg" }),
);
