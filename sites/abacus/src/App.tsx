import { FloatingAction, SitePage } from "@sites/kit";
import { SCENES } from "./scenes/index.ts";
import { SiteFooter, SiteHeader } from "./ui/Chrome.tsx";

// The install section already shows the command, so the floating button hides over it and the hero.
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
