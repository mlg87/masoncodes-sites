interface MenuBarGlyphProps {
  color: string;
  // The bars are cut out of the bubble, so they take the color of whatever the bubble sits on.
  cut: string;
  size?: number;
}

// The menu bar mark from the icon: a speech bubble with a waveform, filled in the state's color
// (#17). Only the fill changes between states, as the README describes.
export function MenuBarGlyph({ color, cut, size = 22 }: MenuBarGlyphProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill={color}
        d="M7 3h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5l-4 4v-4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z"
      />
      <path
        stroke={cut}
        strokeWidth="1.8"
        strokeLinecap="round"
        d="M8 10v2M11 8.5v5M14 9.5v3M17 10.5v1"
      />
    </svg>
  );
}
