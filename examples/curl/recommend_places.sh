#!/usr/bin/env bash
# POST /recommendations: recommends places from what you know of the person, each with why and where it
# came from. Anywhere keeps only the ones it finds on Apple Maps, near the person, new to them and
# relevant; `rejected` says why each other one was not, to send it again better grounded.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' -X POST "$API/recommendations" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  --data-binary @- <<'JSON'
{
    "recommendations": [{
      "kind": "place",
      "name": "Musée d'Orsay",
      "city": "Paris",
      "category": "museum",
      "reason": "You keep telling me how much you love the Impressionists, Monet above all",
      "evidence": { "topic": "Monet and Impressionism", "last_discussed": "this_month", "mentioned_by_name": true },
      "confidence": 0.9
    }]
}
JSON
