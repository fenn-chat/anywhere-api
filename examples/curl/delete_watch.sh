#!/usr/bin/env bash
# DELETE /watches/{watch_id}: stop a watch. The events it fired stay in list_events.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
WATCH_ID="${1:?usage: ./delete_watch.sh <watch_id>}"

curl -sS --fail-with-body -w '\n' -X DELETE "$API/watches/$(jq -rn --arg id "$WATCH_ID" '$id | @uri')" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
