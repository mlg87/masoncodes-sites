#!/usr/bin/env bash
# Creates a record in a Netlify DNS zone unless it already exists (#4). masoncod.es stays on Netlify DNS, which also
# carries the portfolio site and its mail, so CloudFormation can't manage these records.
set -euo pipefail

if (($# != 4)); then
  echo "usage: $0 <zone> <type> <hostname> <value>" >&2
  exit 2
fi
readonly zone=$1 type=$2 hostname=${3%.} value=${4%.}
readonly api=https://api.netlify.com/api/v1

token="${NETLIFY_AUTH_TOKEN:-}"
if [[ -z $token ]]; then
  token=$(jq -r '.users[.userId].auth.token' "$HOME/Library/Preferences/netlify/config.json")
fi

# The token goes in through a config file descriptor so it never shows in the process list.
netlify_api() {
  curl --fail --silent --show-error --config <(printf 'header = "Authorization: Bearer %s"\n' "$token") "$@"
}

zone_id=$(netlify_api "$api/dns_zones" | jq -r --arg zone "$zone" '.[] | select(.name == $zone) | .id')
if [[ -z $zone_id ]]; then
  echo "No Netlify DNS zone named $zone" >&2
  exit 1
fi

existing=$(netlify_api "$api/dns_zones/$zone_id/dns_records" |
  jq -r --arg type "$type" --arg hostname "$hostname" \
    '.[] | select(.type == $type and .hostname == $hostname) | .value | rtrimstr(".")')

if [[ $existing == "$value" ]]; then
  echo "$type $hostname already points at $value"
  exit 0
fi
# Replacing a record is never done here: something else owns it.
if [[ -n $existing ]]; then
  echo "$type $hostname points at $existing, not $value: change it in Netlify" >&2
  exit 1
fi

netlify_api --header 'Content-Type: application/json' --output /dev/null \
  --data "$(jq -n --arg type "$type" --arg hostname "$hostname" --arg value "$value" \
    '{type: $type, hostname: $hostname, value: $value, ttl: 3600}')" \
  "$api/dns_zones/$zone_id/dns_records"
echo "Created $type $hostname -> $value"
