#!/usr/bin/env bash
# POST /watches: tell me, once, when a friend arrives at one of my places.
# The friend (list_friends) must share their location with the person; the
# place is one from list_places. Every watch ends: here in 7 days, unless
# you give another expires_at. Read what fires with list_events.sh.
# Usage: ./create_watch.sh <person_id> <place_id> [expires_at]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
PERSON_ID="${1:?usage: ./create_watch.sh <person_id> <place_id> [expires_at]}"
PLACE_ID="${2:?usage: ./create_watch.sh <person_id> <place_id> [expires_at]}"
# In 7 days, as BSD date (macOS) or GNU date says it.
EXPIRES_AT="${3:-$(date -u -v+7d +%Y-%m-%dT%H:%M:%SZ 2>/dev/null || date -u -d '+7 days' +%Y-%m-%dT%H:%M:%SZ)}"

curl -sS --fail-with-body -w '\n' -X POST "$API/watches" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -cn --arg person "$PERSON_ID" --arg place "$PLACE_ID" --arg expires "$EXPIRES_AT" \
    '{person_id: $person, place_id: $place, event: "arrives", mode: "once", expires_at: $expires,
      action: "Tell her the table is booked under Ada", note: "Tell me when she gets to the restaurant"}')"
