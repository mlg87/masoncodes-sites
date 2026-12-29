#!/usr/bin/env bash
# Publishes a built sites/<name>/dist under <name>/ in the shared bucket, then invalidates that site's paths (#5). The
# Deploy workflow (.github/workflows/deploy.yml) runs it; see docs/hosting.md.
#
# The order keeps every page pointing at files that exist: new hashed assets go up first, then the pages that name
# them, then the invalidation, and only once it completes are the previous build's assets deleted.
set -euo pipefail

if (($# != 1)); then
  echo "usage: $0 <site>" >&2
  exit 2
fi
readonly site=$1
readonly bucket=${SITES_BUCKET:?set it to the BucketName output of the masoncodes-sites stack}
readonly distribution=${SITES_DISTRIBUTION_ID:?set it to the DistributionId output of the masoncodes-sites stack}

# The name becomes an S3 prefix that --delete runs against.
if [[ ! $site =~ ^[a-z0-9-]+$ ]]; then
  echo "$site is not a site name" >&2
  exit 2
fi

# Vite names every file under assets/ by its content hash, so a year-long cache never serves a stale one.
readonly ASSET_CACHE='public,max-age=31536000,immutable'
# Browsers revalidate pages every time; CloudFront keeps them (s-maxage) until the invalidation below.
readonly PAGE_CACHE='public,max-age=0,s-maxage=31536000,must-revalidate'
export AWS_PAGER=''

cd "$(dirname "$0")/../sites/$site"
if [[ ! -f dist/index.html ]]; then
  echo "sites/$site has no build: run pnpm --filter @sites/$site build" >&2
  exit 1
fi
cd dist

aws s3 sync assets "s3://$bucket/$site/assets" --cache-control "$ASSET_CACHE"

# --delete skips what --exclude hides, so this leaves the previous build's assets for the last step.
aws s3 sync . "s3://$bucket/$site" --exclude 'assets/*' --delete --cache-control "$PAGE_CACHE"

# The router's rewritten URI is the cache key, so the paths carry the site's prefix.
invalidation=$(
  aws cloudfront create-invalidation --distribution-id "$distribution" --paths "/$site/*" \
    --query Invalidation.Id --output text
)
echo "Waiting for invalidation $invalidation"
aws cloudfront wait invalidation-completed --distribution-id "$distribution" --id "$invalidation"

aws s3 sync assets "s3://$bucket/$site/assets" --delete --cache-control "$ASSET_CACHE"
