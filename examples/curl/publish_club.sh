#!/usr/bin/env bash
# POST /clubs/{club_id}/publish: makes a Club public: listed in Discover, open
# to anyone. It always asks the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./publish_club.sh <club_id> <revision> [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./publish_club.sh <club_id> <revision> [what_they_said_yes_to]}" '$id | @uri')
REVISION="${2:?usage: ./publish_club.sh <club_id> <revision> [what_they_said_yes_to]}"
CONFIRMED="${3:-}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/publish" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson revision "$REVISION" --arg confirmed "$CONFIRMED" \
    '{$revision} + if $confirmed == "" then {} else {$confirmed} end')"
