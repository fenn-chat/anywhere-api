"""POST /watches: tell me, once, when a friend arrives at one of my places.

The friend (list_friends) must share their location with the person; the place
is one from list_places. Every watch ends: here in 7 days. Read what fires
with list_events.py.

Usage: python3 create_watch.py <person_id> <place_id>
"""

import json
import os
import sys
import uuid
from datetime import datetime, timedelta, timezone

from anywhere import call

if len(sys.argv) != 3:
    sys.exit("usage: python3 create_watch.py <person_id> <place_id>")
expires_at = (datetime.now(timezone.utc) + timedelta(days=7)).isoformat(timespec="seconds")
result = call(
    "POST",
    "/watches",
    body={
        "person_id": sys.argv[1],
        "place_id": sys.argv[2],
        "event": "arrives",
        "mode": "once",
        "expires_at": expires_at,
        "action": "Tell her the table is booked under Ada",
        "note": "Tell me when she gets to the restaurant",
    },
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
