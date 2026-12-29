import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";
import { UnmarkHeading } from "./ui/UnmarkHeading.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="navy" footer={<SiteFooter />}>
      <UnmarkHeading level={1}>This page is unmarked.</UnmarkHeading>
      <p>There's nothing at this address.</p>
      <Button href="/">Back to unmark.masoncod.es</Button>
    </NotFoundPage>
  );
}
