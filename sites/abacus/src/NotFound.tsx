import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="night" footer={<SiteFooter />}>
      <h1>No bead here.</h1>
      <p>There's nothing at this address.</p>
      <Button href="/">Back to abacus.masoncod.es</Button>
    </NotFoundPage>
  );
}
