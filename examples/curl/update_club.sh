#!/usr/bin/env bash
# PATCH /clubs/{club_id}: changes a Club's card, only in the fields sent. The
# answer's edit_id takes it back with undo_club_edit.
# Usage: ./update_club.sh <club_id> <revision>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./update_club.sh <club_id> <revision>}" '$id | @uri')
REVISION="${2:?usage: ./update_club.sh <club_id> <revision>}"

curl -sS --fail-with-body -w '\n' -X PATCH "$API/clubs/$CLUB" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson revision "$REVISION" \
    '{$revision, description: "Coffee, a slow walk and a picnic by the canal. Every Sunday from 10."}')"
