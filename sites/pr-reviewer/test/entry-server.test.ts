import { expect, test } from "vitest";
import site from "../src/entry-server.tsx";

const DOWNLOAD = "https://example.invalid/pr-reviewer-release";

test('render("home") has one <h1>, every scene, the pinned release tag, and the setup workflow', () => {
  const html = site.render("home");
  expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  for (const id of ["hero", "thread", "owners", "quiet", "setup"]) {
    expect(html).toContain(`id="${id}"`);
  }
  expect(html).toContain(DOWNLOAD);
  expect(html).toContain("uses: mlg87/pr-reviewer-slack-notify-action@v0.0.0");
  expect(html).toContain("mlg87/pr-reviewer-slack-notify-action@v0.0.0");
});

test('render("home") shows the final state of each scene without a script', () => {
  const html = site.render("home");
  // React splits text around values with comments, and styling around them with tags.
  const text = html.replace(/<[^>]*>/g, "");
  expect(text).toContain("Merged.");
  expect(text).toContain("Changes requested on");
  expect(text).toContain("skips them");
  expect(text).toContain("ignore-draft-prs");
  expect(html).not.toContain("data-motion");
});

test('head("home") describes the action and its release; head("not-found") is noindex', () => {
  const jsonLd = site.head("home").match(/<script type="application\/ld\+json">(.*)<\/script>/);
  expect(JSON.parse(jsonLd?.[1] ?? "")).toMatchObject({
    "@type": "SoftwareApplication",
    url: "https://pr-reviewer.masoncod.es/",
    softwareVersion: "0.0.0",
    downloadUrl: DOWNLOAD,
  });
  expect(site.head("not-found")).toContain('<meta name="robots" content="noindex" />');
});

test('render("not-found") has its own heading and a link home', () => {
  const html = site.render("not-found");
  expect(html).toContain("No reviewers here.");
  expect(html).toMatch(/<a [^>]*href="\/"[^>]*>Back to pr-reviewer\.masoncod\.es<\/a>/);
});
