#!/usr/bin/env bash
# GET /events: what this connection's watches fired, oldest first. Keep the
# answer's cursor and pass it next time to read only what is new.
# Usage: ./list_events.sh [after]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' -G "$API/events" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  ${1:+--data-urlencode "after=$1"}
