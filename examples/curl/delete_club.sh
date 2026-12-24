#!/usr/bin/env bash
# DELETE /clubs/{club_id}: deletes a Club, its places and its chat, for
# everyone and for good. It always asks the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./delete_club.sh <club_id> [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./delete_club.sh <club_id> [what_they_said_yes_to]}" '$id | @uri')
CONFIRMED="${2:-}"

query=()
if [ -n "$CONFIRMED" ]; then query=(--data-urlencode "confirmed=$CONFIRMED"); fi

curl -sS --fail-with-body -w '\n' -G -X DELETE "$API/clubs/$CLUB" \
  ${query[@]+"${query[@]}"} \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
