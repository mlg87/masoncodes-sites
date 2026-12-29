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
| GitHub OIDC provider | one per account, created by `deploy.sh` if missing |
| Error page | [`infra/shared/404.html`](../infra/shared/404.html) at the bucket root; it loads the requesting site's `/404.html` |

A label with no files under its prefix, such as `nosuchsite.masoncod.es`, answers 404.

## Cost

The distribution is on the CloudFront Free plan: $0 a month, with no overage charges. An account holds three Free
plans, one per distribution, which is why the sites share one. ACM certificates are free and DNS stays on Netlify.

## Deploy

```bash
aws sso login --profile unmark
netlify login   # or export NETLIFY_AUTH_TOKEN
infra/deploy.sh
```

The script is safe to run again. It creates DNS records only when they are missing and never changes an existing one.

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
