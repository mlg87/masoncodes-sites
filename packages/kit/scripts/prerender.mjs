#!/usr/bin/env node
// Writes the SSR markup into the client build's HTML, so each page ships real content before any
// script runs. Run from a site's folder after both Vite builds.
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dist = resolve("dist");
const template = readFileSync(`${dist}/index.html`, "utf8");

for (const placeholder of ["<!--app-head-->", "<!--app-html-->", '<div id="app">']) {
  if (!template.includes(placeholder)) {
    console.error(`dist/index.html is missing ${placeholder}`);
    process.exit(1);
  }
}

const { default: entry } = await import(pathToFileURL(resolve("dist-server/entry-server.js")).href);

// Replacer functions, so a "$" in the head or markup is never read as a replacement pattern.
function page(name) {
  return template
    .replace("<!--app-head-->", () => entry.head(name))
    .replace('<div id="app">', `<div id="app" data-page="${name}">`)
    .replace("<!--app-html-->", () => entry.render(name));
}

writeFileSync(`${dist}/index.html`, page("home"));
writeFileSync(`${dist}/404.html`, page("not-found"));
for (const [name, content] of Object.entries(entry.files())) {
  writeFileSync(`${dist}/${name}`, content);
}
