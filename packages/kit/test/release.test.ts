import { describe, expect, test } from "vitest";
import { pickRelease } from "../src/release.ts";

const BASE = "https://github.com/mlg87/unmark/releases";
const DMG = /^Unmark-.+\.dmg$/;

function release(tag_name: string, assetNames: string[]) {
  return {
    tag_name,
    html_url: `${BASE}/tag/${tag_name}`,
    assets: assetNames.map((name) => ({
      name,
      browser_download_url: `${BASE}/download/${tag_name}/${name}`,
    })),
  };
}

describe("pickRelease", () => {
  test("returns the version and matching asset of a release shaped like v0.1.0", () => {
    expect(pickRelease(release("v0.1.0", ["appcast.xml", "Unmark-0.1.0.dmg"]), DMG)).toEqual({
      version: "0.1.0",
      tag: "v0.1.0",
      downloadUrl: `${BASE}/download/v0.1.0/Unmark-0.1.0.dmg`,
    });
  });

  test("throws when the release has no matching asset", () => {
    expect(() => pickRelease(release("v0.1.0", ["appcast.xml"]), DMG)).toThrow(
      "No asset matching /^Unmark-.+\\.dmg$/ in release v0.1.0",
    );
  });

  test("links the release page when no asset is asked for", () => {
    expect(pickRelease(release("v0.2.0", [])).downloadUrl).toBe(`${BASE}/tag/v0.2.0`);
  });

  test.each([
    ["v1.2.3-rc1", "1.2.3-rc1"],
    ["menubar-v1.2.0", "1.2.0"],
  ])("reads the version of %s as %s", (tag, version) => {
    expect(pickRelease(release(tag, [])).version).toBe(version);
  });
});
