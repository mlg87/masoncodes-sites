import { Button, Footer, Header } from "@sites/kit";

const REPO = "https://github.com/mlg87/lapcat";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <img src="/favicon-192.png" alt="" width="32" height="32" />
          <span>LapCat</span>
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
      wordmark="LapCat"
      links={[
        { label: "Source on GitHub", href: REPO },
        { label: "Releases", href: `${REPO}/releases` },
      ]}
      // The repository names no license yet, so none is named here (#11).
      legal="© 2026 Mason Goetz."
    />
  );
}
