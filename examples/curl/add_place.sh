#!/usr/bin/env bash
# POST /places: saves a venue tagged wantToGo (the person wants to go), with a note.
# 201 creates a place. 200 merges a match. On 409 confirmation_required,
# verify the pending pin and use update_place on its ID.
# On a retry, reuse the original Idempotency-Key.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' -X POST "$API/places" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "name": "Café de Flore",
    "lat": 48.854,
    "lng": 2.3326,
    "address": "172 Boulevard Saint-Germain, 75006 Paris, France",
    "category": "cafe",
    "tags": ["wantToGo"],
    "note": "Hot chocolate on the terrace"
  }'
