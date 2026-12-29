// The site's responsive images, social card, and favicons, built from the sources in src/assets/
// (#183, #192). `front-right` of the 3D mark renders was dropped from the page (#195).
import { brandImages, responsiveImage, writeImage } from "@sites/kit/images";

const assets = "src/assets";
const icon = `${assets}/artwork/AppIcon.png`;
const SCREENSHOTS = ["preview-light", "preview-dark", "split-light", "split-dark"];
const MARK_ANGLES = ["front-left", "front", "top"];
const ICON_SIZES = [64, 256, 512];

await Promise.all([
  ...SCREENSHOTS.map((name) =>
    responsiveImage(`${assets}/app/${name}.png`, name, { widths: [800, 1600], pngWidth: 1600 }),
  ),
  ...MARK_ANGLES.map((angle) =>
    responsiveImage(`${assets}/artwork/mark-3d/${angle}.png`, `mark-${angle}`, {
      widths: [480, 960],
      pngWidth: 960,
    }),
  ),
  ...ICON_SIZES.flatMap((size) => {
    const out = `${assets}/generated/app-icon-${size}`;
    return [
      writeImage(icon, `${out}.png`, (image) => image.resize(size).png({ compressionLevel: 9 })),
      writeImage(icon, `${out}.webp`, (image) => image.resize(size).webp()),
    ];
  }),
  // 0.2237 is the macOS app icon's corner radius, so the favicons match the Dock icon.
  brandImages({
    og: `${assets}/brand/banner.png`,
    icon,
    background: "#02163B",
    cornerRatio: 0.2237,
  }),
]);
