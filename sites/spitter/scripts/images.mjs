// The app icon sizes, social card, and favicons. The source is a copy of mlg87/spitter's
// assets/icon-1024.png.
import { brandImages, writeImage } from "@sites/kit/images";

const assets = "src/assets";
const icon = `${assets}/icon.png`;

await Promise.all([
  ...[64, 128].map((size) =>
    writeImage(icon, `${assets}/generated/app-icon-${size}.png`, (image) =>
      image.resize(size).png({ compressionLevel: 9 }),
    ),
  ),
  // The icon's corners are transparent, so the favicons need no corner mask. The navy background
  // matches the icon's own gradient.
  brandImages({ og: icon, icon, background: "#151a2e" }),
]);
