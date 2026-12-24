#!/usr/bin/env bash
# POST /clubs/{club_id}/places: adds, changes, removes and orders a Club's
# places in one transaction. A place with an id is changed, one without is
# added, here a kiosk.
# Usage: ./edit_club_places.sh <club_id> <revision>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./edit_club_places.sh <club_id> <revision>}" '$id | @uri')
REVISION="${2:?usage: ./edit_club_places.sh <club_id> <revision>}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/places" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson revision "$REVISION" \
    '{$revision, places: [{"name": "Kiosk by the lock", "subtitle": "Lemonade", "lat": 48.876, "lng": 2.364}]}')"
