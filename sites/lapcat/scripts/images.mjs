// The favicons, Apple touch icon, and social card, from the copies of mlg87/lapcat's docs/design
// (#11).
import { brandImages } from "@sites/kit/images";

const assets = "src/assets";

// The social card uses the README header, which carries the wordmark and the icon. Its cream is
// the icon's own paper, so the padding blends in.
await brandImages({
  og: `${assets}/banner.png`,
  icon: `${assets}/icon.png`,
  background: "#fdeedd",
  cornerRatio: 0.2237,
});
