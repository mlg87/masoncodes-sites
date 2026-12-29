import { Button, CopyCommand } from "@sites/kit";
import styles from "./Install.module.css";

const REPO = "https://github.com/mlg87/lapcat";

// The build is self-signed and not notarized, so macOS blocks its first launch. The quarantine
// flag is removed here, and the Gatekeeper prompt is answered per macOS version (#11).
export function Install() {
  return (
    <div className={styles.layout}>
      <div className={styles.copy}>
        <h2>Install in three steps.</h2>
        <ol className={styles.steps}>
          <li>
            <p>Download the Universal 2 zip from the latest release.</p>
            <Button variant="primary" href={__RELEASE__.downloadUrl}>
              Download for macOS
            </Button>
          </li>
          <li>
            <p>Move LapCat.app to Applications.</p>
          </li>
          <li>
            <p>
              LapCat is self-signed and not notarized, so macOS blocks the first launch. Run this
              once:
            </p>
            <CopyCommand command="xattr -dr com.apple.quarantine /Applications/LapCat.app" />
            <CopyCommand command="open /Applications/LapCat.app" />
            <p className={styles.note}>
              macOS 15 and later: System Settings → Privacy &amp; Security → Open Anyway. macOS 14:
              right-click LapCat.app and choose Open.
            </p>
          </li>
        </ol>
      </div>
      <div className={styles.copy}>
        <h2>Pick a language model.</h2>
        <ul className={styles.models}>
          <li>
            <strong>Claude CLI.</strong> Uses your existing <code>claude</code> command.
          </li>
          <li>
            <strong>Claude API.</strong> Uses an Anthropic key stored in your Keychain.
          </li>
          <li>
            <strong>Local Qwen3 4B.</strong> Runs on your Mac through the bundled llama-server,
            about 2.5 GB.
          </li>
        </ul>
        <p className={styles.note}>
          Needs macOS 14.2 or later. Source and issues on <a href={REPO}>GitHub</a>.
        </p>
      </div>
    </div>
  );
}
