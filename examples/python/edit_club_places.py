"""POST /clubs/{club_id}/places: adds, changes, removes and orders a Club's
places in one transaction. A place with an id is changed, one without is
added, here a kiosk.

Usage: python3 edit_club_places.py <club_id>
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 edit_club_places.py <club_id>")
club = sys.argv[1]
revision = call("GET", club_path(club))["club"]["revision"]
result = call(
    "POST",
    club_path(club, "places"),
    body={"revision": revision, "places": [{"name": "Kiosk by the lock", "subtitle": "Lemonade", "lat": 48.876, "lng": 2.364}]},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
