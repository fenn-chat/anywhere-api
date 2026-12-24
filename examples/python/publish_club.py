"""POST /clubs/{club_id}/publish: makes a Club public: listed in Discover,
open to anyone. It always asks the person.

Usage: python3 publish_club.py <club_id>
"""

import json
import os
import sys
import uuid

from anywhere import call, call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 publish_club.py <club_id>")
club = sys.argv[1]
revision = call("GET", club_path(club))["club"]["revision"]
result = call_after_yes(
    "POST",
    club_path(club, "publish"),
    body={"revision": revision},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
