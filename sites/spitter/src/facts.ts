// The menu bar states, from the Spitter README's color table (#17). The colors are the app's own
// (Sources/Spitter), so each swatch matches what a visitor sees in the menu bar.
export interface MenuState {
  id: "recording" | "transcribing" | "pasted" | "clipboard" | "failed" | "empty" | "permission";
  name: string;
  color: string;
  flashes: boolean;
  meaning: string;
}

export const MENU_STATES: readonly MenuState[] = [
  {
    id: "recording",
    name: "Recording",
    color: "#FF2E70",
    flashes: false,
    meaning: "The hotkey is held and Spitter is listening.",
  },
  {
    id: "transcribing",
    name: "Transcribing",
    color: "#7A5CFF",
    flashes: false,
    meaning: "Your speech is being turned into text.",
  },
  {
    id: "pasted",
    name: "Pasted",
    color: "#30C75E",
    flashes: true,
    meaning: "The text went into the focused field.",
  },
  {
    id: "clipboard",
    name: "Clipboard",
    color: "#0A85FF",
    flashes: true,
    meaning: "The text was left on the clipboard. Paste it wherever you like.",
  },
  {
    id: "failed",
    name: "Failed",
    color: "#FF8C0D",
    flashes: true,
    meaning: "Dictation failed. The menu shows why.",
  },
  {
    id: "empty",
    name: "Empty",
    color: "#8F8F94",
    flashes: true,
    meaning: "Nothing was said.",
  },
  {
    id: "permission",
    name: "Permission missing",
    color: "#A63833",
    flashes: false,
    meaning: "A permission is missing. The mark stays steady until it is granted.",
  },
];

export function menuState(id: MenuState["id"]): MenuState {
  const state = MENU_STATES.find((candidate) => candidate.id === id);
  if (!state) {
    throw new Error(`No menu bar state named ${id}`);
  }
  return state;
}

export const SAMPLE = "Move the launch review to Thursday and send the notes to Dana.";

export const INSTALL_COMMAND =
  "curl -fsSL https://raw.githubusercontent.com/mlg87/spitter/main/install.sh | bash";
