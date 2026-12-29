import png128 from "../assets/generated/logo-128.png";
import png512 from "../assets/generated/logo-512.png";

// The abacus logo, generated from the product's own SVG by scripts/images.mjs (#20).
export function Mark({ size, alt = "" }: { size: number; alt?: string }) {
  return (
    <img
      src={png128}
      srcSet={`${png128} 128w, ${png512} 512w`}
      sizes={`${size}px`}
      width={size}
      height={size}
      alt={alt}
    />
  );
}
