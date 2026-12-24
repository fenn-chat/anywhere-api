#!/usr/bin/env bash
# PUT /clubs/{club_id}/subscription: adds a Club to the person's own, its
# places on their map. It always asks them, and never turns notifications on.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./subscribe_club.sh <club_id> [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./subscribe_club.sh <club_id> [what_they_said_yes_to]}" '$id | @uri')
CONFIRMED="${2:-}"

curl -sS --fail-with-body -w '\n' -X PUT "$API/clubs/$CLUB/subscription" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg confirmed "$CONFIRMED" \
    '{} + if $confirmed == "" then {} else {$confirmed} end')"
