import { Button, Footer, Header } from "@sites/kit";
import { AppIcon } from "./AppIcon.tsx";

const REPO = "https://github.com/mlg87/spitter";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <AppIcon size={48} />
          <span>Spitter</span>
        </>
      }
    >
      <a href={REPO}>GitHub</a>
      <Button variant="primary" size="small" href="#install">
        Install
      </Button>
    </Header>
  );
}

export function SiteFooter() {
  return (
    <Footer
      wordmark="Spitter"
      links={[
        { label: "Source on GitHub", href: REPO },
        { label: "Release notes", href: `${REPO}/releases` },
      ]}
      // The repository has no LICENSE file, so no license is named (#13).
      legal="© 2026 Mason Goetz. Source on GitHub."
    />
  );
}
