import { Button, Footer, Header } from "@sites/kit";
import { AppIcon } from "./AppIcon.tsx";

const REPO = "https://github.com/mlg87/lcj";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <AppIcon size={48} />
          <span>Clusage</span>
        </>
      }
    >
      <a href={`${REPO}/tree/main/clusage-menubar`}>GitHub</a>
      <Button variant="primary" size="small" href={__RELEASE__.downloadUrl}>
        Download
      </Button>
    </Header>
  );
}

export function SiteFooter() {
  return (
    <Footer
      wordmark="Clusage"
      links={[
        { label: "Source on GitHub", href: `${REPO}/tree/main/clusage-menubar` },
        { label: "Release notes", href: `${REPO}/releases` },
      ]}
      // The repository has no LICENSE file, so no license is named (#13).
      legal="© 2026 Mason Goetz. Not affiliated with Anthropic or OpenAI."
    />
  );
}
