"""PATCH /clubs/{club_id}/subscription: shows a subscribed Club's places on
the person's map, first in Your Clubs.

Usage: python3 update_club_preferences.py <club_id>
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 update_club_preferences.py <club_id>")
club = sys.argv[1]
result = call(
    "PATCH",
    club_path(club, "subscription"),
    body={"on_map": True, "position": 1},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
