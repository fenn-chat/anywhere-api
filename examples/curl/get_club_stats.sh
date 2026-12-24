#!/usr/bin/env bash
# GET /clubs/{club_id}/stats: how often a Club's places were opened, its
# subscribers and its past seven days. For its editors alone.
# Usage: ./get_club_stats.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./get_club_stats.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' "$API/clubs/$CLUB/stats" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
