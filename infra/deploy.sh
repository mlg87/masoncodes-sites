#!/usr/bin/env bash
# Creates or updates the shared host for <name>.masoncod.es (#4): certificate, stack (stack.yml), error page, and DNS.
# See docs/hosting.md.
set -euo pipefail

readonly ACCOUNT_ID=913666147211
readonly DOMAIN=masoncod.es
readonly STACK=masoncodes-sites

# The default profile is a different account, so the sites' account is opted into, never assumed.
export AWS_PROFILE="${AWS_PROFILE:-unmark}"
# CloudFront only takes certificates from us-east-1.
export AWS_REGION=us-east-1
export AWS_PAGER=''

cd "$(dirname "$0")"

account=$(aws sts get-caller-identity --query Account --output text)
if [[ $account != "$ACCOUNT_ID" ]]; then
  echo "AWS_PROFILE=$AWS_PROFILE reaches account $account, not $ACCOUNT_ID: run 'aws sso login --profile unmark'" >&2
  exit 1
fi

readonly oidc_provider=arn:aws:iam::$ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com
if ! aws iam get-open-id-connect-provider --open-id-connect-provider-arn "$oidc_provider" >/dev/null 2>&1; then
  aws iam create-open-id-connect-provider --url https://token.actions.githubusercontent.com \
    --client-id-list sts.amazonaws.com
fi

certificate=$(aws acm list-certificates --certificate-statuses ISSUED PENDING_VALIDATION \
  --query "CertificateSummaryList[?DomainName=='*.$DOMAIN'].CertificateArn | [0]" --output text)
if [[ $certificate == None ]]; then
  certificate=$(aws acm request-certificate --domain-name "*.$DOMAIN" --validation-method DNS \
    --query CertificateArn --output text)
fi

# ACM fills in the validation record a few seconds after the request.
record_name=None
for _ in {1..30}; do
  read -r record_name record_value < <(aws acm describe-certificate --certificate-arn "$certificate" \
    --query 'Certificate.DomainValidationOptions[0].ResourceRecord.[Name,Value]' --output text)
  [[ $record_name != None ]] && break
  sleep 2
done
if [[ $record_name == None ]]; then
  echo "ACM gave no validation record for $certificate" >&2
  exit 1
fi
# The record stays: ACM renews the certificate against it.
./dns.sh "$DOMAIN" CNAME "$record_name" "$record_value"
aws acm wait certificate-validated --certificate-arn "$certificate"

aws cloudformation deploy --stack-name "$STACK" --template-file stack.yml \
  --capabilities CAPABILITY_NAMED_IAM \
  --no-fail-on-empty-changeset \
  --parameter-overrides "DomainName=$DOMAIN" "CertificateArn=$certificate"

output() {
  aws cloudformation describe-stacks --stack-name "$STACK" \
    --query "Stacks[0].Outputs[?OutputKey=='$1'].OutputValue" --output text
}

# A short max-age, so a change to this page needs no invalidation.
aws s3 cp shared/404.html "s3://$(output BucketName)/404.html" \
  --content-type 'text/html; charset=utf-8' --cache-control 'public,max-age=300'

./dns.sh "$DOMAIN" CNAME "*.$DOMAIN" "$(output DistributionDomainName)"

aws cloudformation describe-stacks --stack-name "$STACK" \
  --query 'Stacks[0].Outputs[].[OutputKey,OutputValue]' --output table
