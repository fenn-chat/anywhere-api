#!/usr/bin/env bash
# POST /clubs/{club_id}/live: gets the person's live location in their Club
# ready, for 15, 60 or 120 minutes, and starts nothing: they open the answer's
# live.url and tap.
# Usage: ./prepare_club_live.sh <club_id> [minutes]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./prepare_club_live.sh <club_id> [minutes]}" '$id | @uri')
MINUTES="${2:-60}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/live" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson minutes "$MINUTES" \
    '{$minutes}')"
