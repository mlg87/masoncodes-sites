import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="paper" footer={<SiteFooter />}>
      <h1>Nothing was recorded here.</h1>
      <p>There's no page at this address.</p>
      <Button href="/">Back to lapcat.masoncod.es</Button>
    </NotFoundPage>
  );
}
