#!/usr/bin/env bash
# POST /clubs/{club_id}/reviews/{thing_id}: sends a person at Anywhere the one
# answer an editor may give about something under review, by its id in
# get_club's under_review. It always asks the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./reply_to_club_review.sh <club_id> <thing_id> [text] [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./reply_to_club_review.sh <club_id> <thing_id> [text] [what_they_said_yes_to]}" '$id | @uri')
THING_ID="${2:?usage: ./reply_to_club_review.sh <club_id> <thing_id> [text] [what_they_said_yes_to]}"
TEXT="${3:-It is a restaurant, open to everyone.}"
CONFIRMED="${4:-}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/reviews/$THING_ID" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg text "$TEXT" --arg confirmed "$CONFIRMED" \
    '{$text} + if $confirmed == "" then {} else {$confirmed} end')"
