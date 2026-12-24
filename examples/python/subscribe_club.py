"""PUT /clubs/{club_id}/subscription: adds a Club to the person's own, its
places on their map. It always asks them, and never turns notifications on.

Usage: python3 subscribe_club.py <club_id>
"""

import json
import os
import sys
import uuid

from anywhere import call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 subscribe_club.py <club_id>")
club = sys.argv[1]
result = call_after_yes(
    "PUT",
    club_path(club, "subscription"),
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
