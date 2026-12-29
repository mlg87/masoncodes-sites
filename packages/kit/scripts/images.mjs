// The build-time image pipeline: each site's scripts/images.mjs calls these from the site's folder,
// so the repo keeps one source image each. Outputs are rewritten only when their source is newer,
// so repeat runs are instant.
import { mkdirSync, statSync } from "node:fs";
import { dirname } from "node:path";
import sharp from "sharp";

const GENERATED = "src/assets/generated";
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

function isFresh(source, output) {
  try {
    return statSync(output).mtimeMs >= statSync(source).mtimeMs;
  } catch {
    return false;
  }
}

export async function writeImage(source, output, transform) {
  if (isFresh(source, output)) {
    return;
  }
  mkdirSync(dirname(output), { recursive: true });
  await transform(sharp(source)).toFile(output);
  console.log(`wrote ${output}`);
}

// Writes src/assets/generated/<name>-<width>.{avif,webp} for each width, and a PNG fallback at
// pngWidth.
export async function responsiveImage(source, name, { widths, pngWidth }) {
  const out = `${GENERATED}/${name}`;
  const jobs = widths.flatMap((width) => [
    writeImage(source, `${out}-${width}.avif`, (image) => image.resize({ width }).avif()),
    writeImage(source, `${out}-${width}.webp`, (image) => image.resize({ width }).webp()),
  ]);
  if (pngWidth) {
    jobs.push(
      writeImage(source, `${out}-${pngWidth}.png`, (image) =>
        image.resize({ width: pngWidth }).png({ compressionLevel: 9 }),
      ),
    );
  }
  await Promise.all(jobs);
}

// Writes the social card and favicons into public/, which Vite copies to the site's root.
//   og: artwork for the 1200x630 card, scaled to fit and padded with `background`. An SVG must hold
//       no live text: CI has none of your fonts.
//   icon: a square source. `cornerRatio` rounds the favicons' corners (0.2237 is the macOS icon).
export async function brandImages({ og, icon, background, cornerRatio = 0 }) {
  const corners = (size) => {
    const radius = size * cornerRatio;
    return Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">` +
        `<rect width="${size}" height="${size}" rx="${radius}" ry="${radius}"/></svg>`,
    );
  };
  const favicon = (size) =>
    writeImage(icon, `public/favicon-${size}.png`, (image) =>
      image
        .resize(size, size)
        .ensureAlpha()
        .composite([{ input: corners(size), blend: "dest-in" }])
        .png({ compressionLevel: 9 }),
    );
  await Promise.all([
    writeImage(og, "public/og.png", (image) =>
      image
        .resize(OG_WIDTH, OG_HEIGHT, { fit: "contain", background })
        .flatten({ background })
        .png({ compressionLevel: 9 }),
    ),
    favicon(32),
    favicon(192),
    // Square, because iOS rounds the corners itself.
    writeImage(icon, "public/apple-touch-icon.png", (image) =>
      image.resize(180, 180).flatten({ background }).png({ compressionLevel: 9 }),
    ),
  ]);
}
