// The app mark is drawn in src/assets/mark.svg; its social card, favicons, and apple icon are made
// from it at build time (#23).
import { brandImages } from "@sites/kit/images";

const mark = "src/assets/mark.svg";

await brandImages({ og: mark, icon: mark, background: "#2358ff", cornerRatio: 0.2237 });
