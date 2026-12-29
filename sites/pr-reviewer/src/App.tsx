import { SitePage } from "@sites/kit";
import { SCENES } from "./scenes/index.ts";
import { SiteFooter, SiteHeader } from "./ui/Chrome.tsx";

export function App() {
  return <SitePage scenes={SCENES} header={<SiteHeader />} footer={<SiteFooter />} />;
}
