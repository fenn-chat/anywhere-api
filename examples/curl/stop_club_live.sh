#!/usr/bin/env bash
# DELETE /clubs/{club_id}/live: takes the person's live location off their
# Club now. What they share with friends stays the same.
# Usage: ./stop_club_live.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./stop_club_live.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' -X DELETE "$API/clubs/$CLUB/live" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
