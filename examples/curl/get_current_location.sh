#!/usr/bin/env bash
# GET /location returns your last known fix. With --fresh, a fix at least
# a minute old means waiting up to 20 seconds for your phone. Check coordinate.at.
# 404 location_not_shared while their phone has shared no location.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
if [[ $# -gt 0 && ( $# -ne 1 || $1 != --fresh ) ]]; then
  echo "usage: ./get_current_location.sh [--fresh]" >&2
  exit 2
fi

curl -sS --fail-with-body -w '\n' "$API/location${1:+?fresh=true}" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
