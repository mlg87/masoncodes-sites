import { Button, Footer, Header } from "@sites/kit";
import { AppIconTile } from "./AppIconTile.tsx";

const REPO = "https://github.com/mlg87/unmark";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <AppIconTile size={40} />
          <span>unmark</span>
        </>
      }
    >
      <a href={REPO}>GitHub</a>
      <Button variant="primary" size="small" href={__RELEASE__.downloadUrl}>
        Download
      </Button>
    </Header>
  );
}

export function SiteFooter() {
  return (
    <Footer
      wordmark="unmark"
      links={[
        { label: "GitHub", href: REPO },
        { label: "Release notes", href: `${REPO}/releases` },
        { label: "License", href: `${REPO}/blob/main/LICENSE` },
      ]}
      legal="Free and open source under the MIT license. © 2026 Mason Goetz."
    />
  );
}
