import { Button, NotFoundPage } from "@sites/kit";
import { SiteFooter } from "./ui/Chrome.tsx";

export function NotFound() {
  return (
    <NotFoundPage block="blue" footer={<SiteFooter />}>
      <h1>No reviewers here.</h1>
      <p>There's nothing at this address.</p>
      <Button href="/">Back to pr-reviewer.masoncod.es</Button>
    </NotFoundPage>
  );
}
