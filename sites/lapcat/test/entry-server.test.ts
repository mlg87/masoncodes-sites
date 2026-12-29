import { expect, test } from "vitest";
import site from "../src/entry-server.tsx";

// The release page stands in for the download: LapCat's v0.1.7 has no zip asset yet (#11).
const DOWNLOAD = "https://github.com/mlg87/lapcat/releases/tag/v0.0.0";

test('render("home") has one <h1>, every scene, the release, and the install commands', () => {
  const html = site.render("home");
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  for (const id of ["hero", "detect", "transcript", "notes", "chat", "export", "install"]) {
    expect(html).toContain(`id="${id}"`);
  }
  expect(html).toContain(DOWNLOAD);
  expect(html).toContain("xattr -dr com.apple.quarantine /Applications/LapCat.app");
  expect(html).toContain("open /Applications/LapCat.app");
});

test('head("home") describes the app and its release; head("not-found") is noindex', () => {
  const jsonLd = site.head("home").match(/<script type="application\/ld\+json">(.*)<\/script>/);
  expect(jsonLd).not.toBeNull();
  const data = JSON.parse(jsonLd?.[1] ?? "{}");
  expect(data.name).toBe("LapCat");
  expect(data.downloadUrl).toBe(DOWNLOAD);
  expect(site.head("not-found")).toContain('content="noindex');
});

test('render("not-found") shows its own heading and a link home', () => {
  const html = site.render("not-found");
  expect(html).toContain("Nothing was recorded here.");
  expect(html).toContain('href="/"');
});
