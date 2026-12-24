#!/usr/bin/env bash
# POST /clubs/{club_id}/undo: takes back one edit, by the edit_id it answered,
# up to 30 days later. What changed elsewhere since stays.
# Usage: ./undo_club_edit.sh <club_id> <edit_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./undo_club_edit.sh <club_id> <edit_id>}" '$id | @uri')
EDIT_ID="${2:?usage: ./undo_club_edit.sh <club_id> <edit_id>}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/undo" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg edit_id "$EDIT_ID" \
    '{$edit_id}')"
