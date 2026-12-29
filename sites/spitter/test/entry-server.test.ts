import { expect, test } from "vitest";
import site from "../src/entry-server.tsx";

const DOWNLOAD = "https://example.invalid/spitter/releases/latest";

test('render("home") has one <h1>, every scene, the release, and the install command', () => {
  const html = site.render("home");
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  for (const id of ["hero", "hold", "menubar", "privacy", "keys", "install"]) {
    expect(html).toContain(`id="${id}"`);
  }
  expect(html).toContain(DOWNLOAD);
  expect(html).toContain(
    "curl -fsSL https://raw.githubusercontent.com/mlg87/spitter/main/install.sh | bash",
  );
});

test('render("home") shows each scene\'s final state without a script', () => {
  const html = site.render("home");
  // React splits text around values with comments, and the styling around them with tags.
  const text = html.replace(/<[^>]*>/g, "");
  expect(text).toContain("Move the launch review to Thursday and send the notes to Dana.");
  expect(text).toContain("Nothing leaves your Mac.");
  expect(html).not.toContain("data-motion");
});

test('head("home") describes the app and its release; head("not-found") is noindex', () => {
  const jsonLd = site.head("home").match(/<script type="application\/ld\+json">(.*)<\/script>/);
  expect(JSON.parse(jsonLd?.[1] ?? "")).toMatchObject({
    "@type": "SoftwareApplication",
    url: "https://spitter.masoncod.es/",
    downloadUrl: DOWNLOAD,
  });
  expect(site.head("not-found")).toContain('<meta name="robots" content="noindex" />');
});

test('render("not-found") has its own heading and a link home', () => {
  const html = site.render("not-found");
  expect(html).toContain("Nothing was said here.");
  expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Back to spitter\.masoncod\.es<\/a>/);
});
