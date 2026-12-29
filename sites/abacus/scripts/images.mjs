// The header mark, favicons, and social card, all from the product's logo (#20). The source is a
// copy of mlg87/abacus's assets/abacus-logo.svg; the tile carries its own rounded corners.
import { brandImages, writeImage } from "@sites/kit/images";

const assets = "src/assets";
const logo = `${assets}/artwork/abacus-logo.svg`;

await Promise.all([
  ...[128, 512].map((size) =>
    writeImage(logo, `${assets}/generated/logo-${size}.png`, (image) =>
      image.resize(size).png({ compressionLevel: 9 }),
    ),
  ),
  brandImages({ og: logo, icon: logo, background: "#0B0A10" }),
]);
