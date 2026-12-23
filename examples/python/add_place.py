"""POST /places: saves a venue tagged wantToGo (the person wants to go), with a note.

201 creates a place. 200 merges a match. On 409 confirmation_required,
verify the pending pin and use update_place on its ID.
On a retry, reuse the original Idempotency-Key.
"""

import uuid

from anywhere import call

result = call(
    "POST",
    "/places",
    body={
        "name": "Café de Flore",
        "lat": 48.854,
        "lng": 2.3326,
        "address": "172 Boulevard Saint-Germain, 75006 Paris, France",
        "category": "cafe",
        "tags": ["wantToGo"],
        "note": "Hot chocolate on the terrace",
    },
    headers={"Idempotency-Key": str(uuid.uuid4())},
)
place = result["place"]
print(f"{result['outcome']}: {place['name']}, tagged {', '.join(place['tags']) or 'nothing'} (id {place['id']})")
