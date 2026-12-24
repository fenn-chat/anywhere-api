#!/usr/bin/env bash
# GET /clubs: the person's own Clubs, in their order. With words, theirs that
# match, then public ones: say who made one before you offer to subscribe the
# person.
# Usage: ./list_clubs.sh [query]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
QUERY="${1:-}"

query=()
if [ -n "$QUERY" ]; then query=(--data-urlencode "query=$QUERY"); fi

curl -sS --fail-with-body -w '\n' -G "$API/clubs" \
  ${query[@]+"${query[@]}"} \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
