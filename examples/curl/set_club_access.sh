#!/usr/bin/env bash
# PUT /clubs/{club_id}/access: changes who opens a Club: only_me, link, or
# selected with people. It always asks the person, and says who loses it.
# Without the last argument nothing changes, and the answer's details.summary
# says what to show them.
# Usage: ./set_club_access.sh <club_id> <revision> [audience] [what_they_said_yes_to]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./set_club_access.sh <club_id> <revision> [audience] [what_they_said_yes_to]}" '$id | @uri')
REVISION="${2:?usage: ./set_club_access.sh <club_id> <revision> [audience] [what_they_said_yes_to]}"
AUDIENCE="${3:-link}"
CONFIRMED="${4:-}"

curl -sS --fail-with-body -w '\n' -X PUT "$API/clubs/$CLUB/access" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --argjson revision "$REVISION" --arg audience "$AUDIENCE" --arg confirmed "$CONFIRMED" \
    '{$revision, $audience} + if $confirmed == "" then {} else {$confirmed} end')"
