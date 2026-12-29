import { siteTestConfig } from "@sites/kit/vite";
import { defineConfig } from "vitest/config";

export default defineConfig(
  siteTestConfig({ downloadUrl: "https://github.com/mlg87/lapcat/releases/tag/v0.0.0" }),
);
