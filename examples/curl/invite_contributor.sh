#!/usr/bin/env bash
# POST /clubs/{club_id}/contributors: asks a friend (list_friends) to help
# with a Club: once they accept, they edit its places and post. It always asks
# the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./invite_contributor.sh <club_id> <person_id> [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./invite_contributor.sh <club_id> <person_id> [what_they_said_yes_to]}" '$id | @uri')
PERSON_ID="${2:?usage: ./invite_contributor.sh <club_id> <person_id> [what_they_said_yes_to]}"
CONFIRMED="${3:-}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/contributors" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg person_id "$PERSON_ID" --arg confirmed "$CONFIRMED" \
    '{$person_id} + if $confirmed == "" then {} else {$confirmed} end')"
