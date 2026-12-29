import { FloatingAction, SitePage } from "@sites/kit";
import { SCENES } from "./scenes/index.ts";
import { SiteFooter, SiteHeader } from "./ui/Chrome.tsx";

// The hero and install sections already show a download button of their own (#11).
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
