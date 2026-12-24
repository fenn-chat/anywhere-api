#!/usr/bin/env bash
# POST /clubs/{club_id}/posts: posts in a Club's chat, under the person's own
# name. It always asks them, with the exact words.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./post_to_club.sh <club_id> [text] [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./post_to_club.sh <club_id> [text] [what_they_said_yes_to]}" '$id | @uri')
TEXT="${2:-Coffee is on me this Sunday.}"
CONFIRMED="${3:-}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/posts" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg text "$TEXT" --arg confirmed "$CONFIRMED" \
    '{$text} + if $confirmed == "" then {} else {$confirmed} end')"
