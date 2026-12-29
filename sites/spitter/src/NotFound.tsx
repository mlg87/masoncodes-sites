import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="navy" footer={<SiteFooter />}>
      <h1>Nothing was said here.</h1>
      <p>There's nothing at this address.</p>
      <Button href="/">Back to spitter.masoncod.es</Button>
    </NotFoundPage>
  );
}
