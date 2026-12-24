#!/usr/bin/env bash
# POST /clubs: makes a private Club, whole in one call: a café, the towpath to
# it as a line, and a lawn as an area. Only the person opens it until they
# decide otherwise.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' -X POST "$API/clubs" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d '{
    "name": "Canal Sunday",
    "description": "Coffee, a slow walk and a picnic by the canal.",
    "category": "outdoors",
    "color": "teal",
    "icon": {"miniature": "river"},
    "places": [
      {
        "name": "Canal café",
        "subtitle": "Start with a flat white",
        "lat": 48.8708,
        "lng": 2.3657,
        "artwork": {"miniature": "coffee"},
        "widgets": [{"text": {"body": "Ask for a table on the terrace."}}]
      },
      {
        "name": "Towpath",
        "line": [
          {"lat": 48.8708, "lng": 2.3657},
          {"lat": 48.874, "lng": 2.363},
          {"lat": 48.879, "lng": 2.365}
        ]
      },
      {
        "name": "Picnic lawn",
        "area": [
          {"lat": 48.879, "lng": 2.365},
          {"lat": 48.88, "lng": 2.365},
          {"lat": 48.88, "lng": 2.367},
          {"lat": 48.879, "lng": 2.367}
        ]
      }
    ]
  }'
