#!/usr/bin/env bash
# GET /watches: who and what is watched for this person, by any of their agents.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' "$API/watches" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
