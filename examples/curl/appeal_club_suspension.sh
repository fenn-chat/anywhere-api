#!/usr/bin/env bash
# POST /clubs/{club_id}/appeal: sends a person at Anywhere the one appeal a
# suspended Club has. It always asks the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./appeal_club_suspension.sh <club_id> [text] [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./appeal_club_suspension.sh <club_id> [text] [what_they_said_yes_to]}" '$id | @uri')
TEXT="${2:-It is my own list. I say so in its description now.}"
CONFIRMED="${3:-}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/appeal" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg text "$TEXT" --arg confirmed "$CONFIRMED" \
    '{$text} + if $confirmed == "" then {} else {$confirmed} end')"
