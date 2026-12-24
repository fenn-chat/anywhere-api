#!/usr/bin/env bash
# DELETE /clubs/{club_id}/contributors/{person_id}: takes the right to edit a
# Club from somebody, or an invitation back. It always asks the person.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./remove_contributor.sh <club_id> <person_id> [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./remove_contributor.sh <club_id> <person_id> [what_they_said_yes_to]}" '$id | @uri')
PERSON_ID="${2:?usage: ./remove_contributor.sh <club_id> <person_id> [what_they_said_yes_to]}"
CONFIRMED="${3:-}"

query=()
if [ -n "$CONFIRMED" ]; then query=(--data-urlencode "confirmed=$CONFIRMED"); fi

curl -sS --fail-with-body -w '\n' -G -X DELETE "$API/clubs/$CLUB/contributors/$PERSON_ID" \
  ${query[@]+"${query[@]}"} \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
