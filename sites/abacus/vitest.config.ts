import { siteTestConfig } from "@sites/kit/vite";
import { defineConfig } from "vitest/config";

export default defineConfig(
  siteTestConfig({
    version: "9.9.9",
    tag: "v9.9.9",
    downloadUrl: "https://example.invalid/release",
  }),
);
