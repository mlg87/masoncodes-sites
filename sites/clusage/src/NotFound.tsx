import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="tomato" footer={<SiteFooter />}>
      <h1>This page ran out.</h1>
      <p>There's nothing at this address.</p>
      <Button href="/">Back to clusage.masoncod.es</Button>
    </NotFoundPage>
  );
}
