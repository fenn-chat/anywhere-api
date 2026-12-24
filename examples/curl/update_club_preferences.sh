#!/usr/bin/env bash
# PATCH /clubs/{club_id}/subscription: shows a subscribed Club's places on the
# person's map, first in Your Clubs.
# Usage: ./update_club_preferences.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./update_club_preferences.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' -X PATCH "$API/clubs/$CLUB/subscription" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d '{"on_map": true, "position": 1}'
