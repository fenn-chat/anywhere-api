#!/usr/bin/env bash
# DELETE /clubs/{club_id}/subscription: takes a Club from the person's own and
# from their map. Places they kept stay.
# Usage: ./unsubscribe_club.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./unsubscribe_club.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' -X DELETE "$API/clubs/$CLUB/subscription" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
