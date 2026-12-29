import icon64 from "../assets/generated/app-icon-64.png?url";
import icon128 from "../assets/generated/app-icon-128.png?url";

interface AppIconProps {
  size: 48 | 128;
}

// The icon is served at the size it is drawn, so the header and install mark each load one file.
export function AppIcon({ size }: AppIconProps) {
  const src = size === 48 ? icon64 : icon128;
  return <img src={src} width={size} height={size} alt="" />;
}
