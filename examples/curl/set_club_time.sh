#!/usr/bin/env bash
# PUT /clubs/{club_id}/places/{place_id}/time: puts a wait on a place, true as
# of now unless true_at says when. Anywhere takes one every 5 minutes for each
# place.
# Usage: ./set_club_time.sh <club_id> <place_id> [minutes]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./set_club_time.sh <club_id> <place_id> [minutes]}" '$id | @uri')
PLACE_ID="${2:?usage: ./set_club_time.sh <club_id> <place_id> [minutes]}"
MINUTES="${3:-15}"

curl -sS --fail-with-body -w '\n' -X PUT "$API/clubs/$CLUB/places/$PLACE_ID/time" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson minutes "$MINUTES" \
    '{label: "Wait for a table", wait_minutes: $minutes}')"
