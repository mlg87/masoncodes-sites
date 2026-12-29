# Hosting

`https://<name>.masoncod.es/` serves `s3://masoncodes-sites-913666147211/<name>/`. All sites share one bucket and one
CloudFront distribution, so a new site needs no new AWS resources and no new DNS record.

## Resources

| What | Where |
|---|---|
| AWS account | `913666147211`, `us-east-1`, CLI profile `unmark` |
| Stack `masoncodes-sites` ([`infra/stack.yml`](../infra/stack.yml)) | private bucket, distribution with the alias `*.masoncod.es`, router function, empty web ACL, CloudFront Free plan, role `masoncodes-sites-deploy` |
| Certificate for `*.masoncod.es` | ACM, requested by [`infra/deploy.sh`](../infra/deploy.sh) |
| DNS | Netlify zone `masoncod.es`: the `*` CNAME and ACM's validation CNAME |
| GitHub OIDC provider | an account prerequisite that no stack owns; see [Account and access](#account-and-access) |
| Error page | [`infra/shared/404.html`](../infra/shared/404.html) at the bucket root; it loads the requesting site's `/404.html` |

A label with no files under its prefix, such as `nosuchsite.masoncod.es`, answers 404.

## Cost

The distribution is on the CloudFront Free plan: $0 a month, with no overage charges. An account holds three Free
plans, one per distribution, which is why the sites share one. ACM certificates are free and DNS stays on Netlify.

## Account and access

The AWS account is `913666147211` (`masoncodes`), not the default profile's account. Reach it through IAM Identity
Center as `masoncodes-ci`, in the `AdministratorAccess` permission set; don't use the root user. Role sessions last
12 hours inside a 90-day sign-in session.

Add the `unmark` profile and its `sso-session` to `~/.aws/config`:

```ini
[profile unmark]
sso_session = unmark
sso_account_id = 913666147211
sso_role_name = AdministratorAccess
region = us-east-1
output = json

[sso-session unmark]
sso_start_url = https://d-906667c446.awsapps.com/start
sso_region = us-east-1
sso_registration_scopes = sso:account:access
```

The deploy role trusts GitHub's OIDC provider, which an account holds once, so it lives outside the stack. `deploy.sh`
creates it when it is missing:

```bash
aws iam create-open-id-connect-provider --url https://token.actions.githubusercontent.com \
  --client-id-list sts.amazonaws.com --profile unmark
```

## Deploy

```bash
aws sso login --profile unmark
netlify login   # or export NETLIFY_AUTH_TOKEN
infra/deploy.sh
```

The script is safe to run again. It creates DNS records only when they are missing and never changes an existing one.

## Publishing

[`deploy.yml`](../.github/workflows/deploy.yml) builds a site and runs
[`infra/publish.sh`](../infra/publish.sh), which uploads it, invalidates `/<name>/*`, and only then deletes the
previous build's assets.

| Trigger | Publishes |
|---|---|
| Push to `main` | each changed site; every site when `packages/`, `infra/`, the workflow, or a root build file changed |
| `gh workflow run deploy.yml -f site=<name>` | that site |
| A product repository's workflow | the site it names |

The publish job runs in the `site` environment, which deploys from `main` alone, and the deploy role trusts nothing
else. The bucket, distribution, and role are written into the workflow, because a called workflow reads the caller's
repository variables.

### From a product repository

Each site shows its product's latest release, so the product repository republishes it after one. Events caused by
`GITHUB_TOKEN` start no workflows, so this follows the release workflow with `workflow_run`:

```yaml
name: Site

on:
  workflow_run:
    workflows: [<release workflow name>]
    types: [completed]
  workflow_dispatch:

jobs:
  publish:
    if: github.event_name == 'workflow_dispatch' || github.event.workflow_run.conclusion == 'success'
    permissions:
      contents: read
      id-token: write
    uses: mlg87/masoncodes-sites/.github/workflows/deploy.yml@main
    with:
      site: <name>
```

The repository also needs a `site` environment restricted to `main`, and its OIDC subject in `DeployRole`.

The limit of one publish per site at a time holds within one repository. A product release that publishes while a push here
publishes the same site can overlap; run the workflow again if the site is left with a missing asset.

## Add a site

1. Add `sites/<name>/`. The name is the subdomain: lowercase letters, digits, and hyphens.
2. Publish it. The stack and DNS already cover it.

If the site is published from another repository, add that repository's OIDC subject to `DeployRole` and run
`infra/deploy.sh`.

## Tear down

1. Empty the bucket: `aws s3 rm s3://masoncodes-sites-913666147211 --recursive --profile unmark`.
2. Delete the stack: `aws cloudformation delete-stack --stack-name masoncodes-sites --profile unmark --region us-east-1`.
3. Delete the certificate in ACM.
4. Delete the two `CNAME` records in Netlify.
