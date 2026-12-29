import { Button, Footer, Header } from "@sites/kit";
import { Mark } from "./Mark.tsx";

const REPO = "https://github.com/mlg87/abacus";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <Mark size={48} />
          <span>abacus</span>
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
      wordmark="abacus"
      links={[
        { label: "Source on GitHub", href: REPO },
        { label: "Releases", href: `${REPO}/releases` },
      ]}
      // The repository has no LICENSE file, so no license is named (#13).
      legal="© 2026 Mason Goetz."
    />
  );
}
