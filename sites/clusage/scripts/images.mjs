// The dropdown screenshots, app icon, social card, and favicons. The sources are copies of
// mlg87/lcj's clusage-menubar/assets.
import { brandImages, responsiveImage, writeImage } from "@sites/kit/images";

const assets = "src/assets";
const icon = `${assets}/icon.png`;

await Promise.all([
  ...["dropdown", "dropdown-dark"].map((name) =>
    responsiveImage(`${assets}/app/${name}.png`, name, { widths: [604, 1208], pngWidth: 1208 }),
  ),
  ...[64, 128].map((size) =>
    writeImage(icon, `${assets}/generated/app-icon-${size}.png`, (image) =>
      image.resize(size).png({ compressionLevel: 9 }),
    ),
  ),
  // The icon carries its own rounded shape and margin, so the favicons need no corner mask.
  brandImages({ og: icon, icon, background: "#c22e16" }),
]);
