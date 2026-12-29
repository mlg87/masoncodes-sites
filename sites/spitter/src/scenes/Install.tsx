import { Button, CopyCommand } from "@sites/kit";
import { INSTALL_COMMAND } from "../facts.ts";
import { AppIcon } from "../ui/AppIcon.tsx";
import styles from "./Install.module.css";

// Permissions match the README table; the Accessibility and Dictation rows say what breaks without
// them, since the menu shows a warning until each is granted (#17).
const PERMISSIONS = [
  { name: "Microphone", where: "Prompted on launch", why: "Records while the hotkey is held." },
  { name: "Speech Recognition", where: "Prompted on launch", why: "Transcribes on-device." },
  {
    name: "Accessibility",
    where: "Privacy & Security → Accessibility",
    why: "Sees the hotkey system-wide and pastes.",
  },
  {
    name: "Dictation",
    where: "Keyboard → Dictation → On",
    why: "Installs the on-device speech model Spitter uses.",
  },
];

export function Install() {
  return (
    <div className={styles.install}>
      <AppIcon size={128} />
      <h2>Install Spitter.</h2>
      <CopyCommand command={INSTALL_COMMAND} />
      <Button variant="primary" href={__RELEASE__.downloadUrl}>
        Download {__RELEASE__.version} from GitHub
      </Button>
      <p className={styles.lede}>
        The installer downloads the latest release, installs it to Applications (or ~/Applications
        if you are not an admin), and launches it. Releases are ad-hoc signed rather than notarized;
        because curl and tar never set the quarantine attribute, Gatekeeper does not prompt.
      </p>
      <h3>Four permissions</h3>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Permission</th>
            <th scope="col">Where</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          {PERMISSIONS.map((permission) => (
            <tr key={permission.name}>
              <th scope="row">{permission.name}</th>
              <td data-label="Where">{permission.where}</td>
              <td data-label="Why">{permission.why}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className={styles.note}>
        By default Spitter listens on Fn. In System Settings → Keyboard, set "Press 🌐 key to" to Do
        Nothing, or Apple's dictation fights Spitter for the key.
      </p>
      <p className={styles.requirements}>Version {__RELEASE__.version} · macOS 13 or later</p>
    </div>
  );
}
