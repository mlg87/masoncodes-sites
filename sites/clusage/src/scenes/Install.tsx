import { Button, CopyCommand } from "@sites/kit";
import { AppIcon } from "../ui/AppIcon.tsx";
import { Patch } from "../ui/Patch.tsx";
import styles from "./Install.module.css";

const SCRIPT =
  "curl -fsSL https://raw.githubusercontent.com/mlg87/lcj/main/clusage-menubar/install.sh | bash";

export function Install() {
  return (
    <div className={styles.install}>
      <AppIcon size={128} />
      <h2>Install Clusage.</h2>
      <div className={styles.cards}>
        <Patch color="cream" className={styles.card}>
          <h3 className={styles.title}>Homebrew</h3>
          {/* Homebrew 7 loads a third-party cask only once it is trusted. */}
          <CopyCommand command="brew trust --cask mlg87/tap/clusage-menubar" />
          <CopyCommand command="brew install --cask mlg87/tap/clusage-menubar" />
        </Patch>
        <Patch color="sky" className={styles.card}>
          <h3 className={styles.title}>Installer script</h3>
          <CopyCommand command={SCRIPT} />
          <p>Downloads the latest release into Applications and launches it.</p>
        </Patch>
        <Patch color="pink" className={styles.card}>
          <h3 className={styles.title}>Download</h3>
          <Button variant="solid" className={styles.download} href={__RELEASE__.downloadUrl}>
            Download Clusage {__RELEASE__.version}
          </Button>
          <p>Open the DMG and drag ClusageMenubar to Applications.</p>
        </Patch>
      </div>
      <ul className={styles.facts}>
        <li>Signed and notarized by Apple</li>
        <li>Updates itself with Sparkle</li>
        <li>macOS 13 or later</li>
      </ul>
    </div>
  );
}
