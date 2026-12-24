"""PUT /clubs/{club_id}/places/{place_id}/time: puts a wait on a place, true
as of now unless true_at says when. Anywhere takes one every 5 minutes for
each place.

Usage: python3 set_club_time.py <club_id> <place_id> [minutes]
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 set_club_time.py <club_id> <place_id> [minutes]")
club = sys.argv[1]
place_id = sys.argv[2]
minutes = int(sys.argv[3]) if len(sys.argv) > 3 else 15
result = call(
    "PUT",
    club_path(club, "places", place_id, "time"),
    body={"label": "Wait for a table", "wait_minutes": minutes},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
