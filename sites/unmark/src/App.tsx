import "@fontsource-variable/fredoka";
import "@fontsource-variable/figtree";
import "@fontsource-variable/jetbrains-mono";
import "./styles/tokens.css";
import "@sites/kit/base.css";
import { FloatingAction, SitePage } from "@sites/kit";
import { SCENES } from "./scenes/index.ts";
import { SiteFooter, SiteHeader } from "./ui/Chrome.tsx";

// Both of these sections already show a download button of their own (#191).
const OWN_DOWNLOAD = ["hero", "install"];

export function App() {
  return (
    <SitePage
      scenes={SCENES}
      header={<SiteHeader />}
      footer={<SiteFooter />}
      floating={
        <FloatingAction href={__RELEASE__.downloadUrl} label="Download" hideOver={OWN_DOWNLOAD} />
      }
    />
  );
}
