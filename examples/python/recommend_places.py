"""POST /recommendations: recommends places from what you know of the person.

Each recommendation says why and where it came from. Anywhere keeps only the
ones it finds on Apple Maps, near the person, new to them and relevant;
`rejected` says why each other one was not, to send it again better grounded.
"""

import uuid

from anywhere import call

result = call(
    "POST",
    "/recommendations",
    body={
        "recommendations": [
            {
                "kind": "place",
                "name": "Musée d'Orsay",
                "city": "Paris",
                "category": "museum",
                "reason": "You keep telling me how much you love the Impressionists, Monet above all",
                "evidence": {"topic": "Monet and Impressionism", "last_discussed": "this_month", "mentioned_by_name": True},
                "confidence": 0.9,
            }
        ]
    },
    headers={"Idempotency-Key": str(uuid.uuid4())},
)
for kept in result["accepted"]:
    print(f"kept: {kept['name']} ({kept['score']})")
for turned_down in result["rejected"]:
    print(f"turned down #{turned_down['index']}: {turned_down['code']}: {turned_down['message']}")
