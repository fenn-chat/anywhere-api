#!/usr/bin/env bash
# GET /clubs/{club_id}: a Club: its card, who may open it, and its places in
# order. To its editors, the revision every edit names.
# Usage: ./get_club.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./get_club.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' "$API/clubs/$CLUB" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
