import { Button, Footer, Header } from "@sites/kit";
import mark from "../assets/mark.svg?url";

const REPO = "https://github.com/mlg87/pr-reviewer-slack-notify-action";

export function SiteHeader() {
  return (
    <Header
      brand={
        <>
          <img src={mark} width={40} height={40} alt="" />
          <span>PR Reviewer</span>
        </>
      }
    >
      <a href={REPO}>GitHub</a>
      <Button variant="primary" size="small" href="#setup">
        Set it up
      </Button>
    </Header>
  );
}

export function SiteFooter() {
  return (
    <Footer
      wordmark="PR Reviewer"
      links={[
        { label: "Source on GitHub", href: REPO },
        { label: "Release notes", href: `${REPO}/releases` },
      ]}
      legal="MIT License. Not affiliated with GitHub or Slack."
    />
  );
}
