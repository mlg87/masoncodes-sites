import { expect, test } from "vitest";
import site from "../src/entry-server.tsx";

const DOWNLOAD = "https://example.invalid/ClusageMenubar-0.0.0.dmg";

test('render("home") has one <h1>, every scene, the release, and both install commands', () => {
  const html = site.render("home");
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  for (const id of ["hero", "layouts", "pace", "dropdown", "codex", "setup", "install"]) {
    expect(html).toContain(`id="${id}"`);
  }
  expect(html).toContain(DOWNLOAD);
  expect(html).toContain("brew install --cask mlg87/tap/clusage-menubar");
  expect(html).toContain("clusage-menubar/install.sh | bash");
});

test('render("home") shows each scene\'s final state without a script', () => {
  const html = site.render("home");
  // React splits text around values with comments, and the styling around them with tags.
  const text = html.replace(/<[^>]*>/g, "");
  expect(text).toContain("Runs out in 1d 22h");
  expect(text).toContain("71% used");
  for (const layout of ["Usage Grid", "Remaining Capacity", "Center Dash"]) {
    expect(html).toContain(`aria-label="${layout} layout`);
  }
  expect(html).not.toContain("data-motion");
});

test('head("home") describes the app and its release; head("not-found") is noindex', () => {
  const jsonLd = site.head("home").match(/<script type="application\/ld\+json">(.*)<\/script>/);
  expect(JSON.parse(jsonLd?.[1] ?? "")).toMatchObject({
    "@type": "SoftwareApplication",
    url: "https://clusage.masoncod.es/",
    softwareVersion: "0.0.0",
    downloadUrl: DOWNLOAD,
  });
  expect(site.head("not-found")).toContain('<meta name="robots" content="noindex" />');
});

test('render("not-found") has its own heading and a link home', () => {
  const html = site.render("not-found");
  expect(html).toContain("This page ran out.");
  expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Back to clusage\.masoncod\.es<\/a>/);
});
