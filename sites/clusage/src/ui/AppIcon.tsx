import png64 from "../assets/generated/app-icon-64.png";
import png128 from "../assets/generated/app-icon-128.png";

// Decorative: it always sits beside the word "Clusage".
export function AppIcon({ size }: { size: number }) {
  return (
    <img
      src={png64}
      srcSet={`${png64} 64w, ${png128} 128w`}
      sizes={`${size}px`}
      width={size}
      height={size}
      alt=""
    />
  );
}
