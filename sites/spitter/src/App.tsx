import { FloatingAction, SitePage } from "@sites/kit";
import { SCENES } from "./scenes/index.ts";
import { SiteFooter, SiteHeader } from "./ui/Chrome.tsx";

// The hero and install sections already carry the install command, so the floating action hides
// while either is on screen.
const OWN_INSTALL = ["hero", "install"];

export function App() {
  return (
    <SitePage
      scenes={SCENES}
      header={<SiteHeader />}
      footer={<SiteFooter />}
      floating={<FloatingAction href="#install" label="Install" hideOver={OWN_INSTALL} />}
    />
  );
}
