"""PUT /clubs/{club_id}/access: changes who opens a Club: only_me, link, or
selected with people. It always asks the person, and says who loses it.

Usage: python3 set_club_access.py <club_id> [audience]
"""

import json
import os
import sys
import uuid

from anywhere import call, call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 set_club_access.py <club_id> [audience]")
club = sys.argv[1]
audience = sys.argv[2] if len(sys.argv) > 2 else "link"
revision = call("GET", club_path(club))["club"]["revision"]
result = call_after_yes(
    "PUT",
    club_path(club, "access"),
    body={"revision": revision, "audience": audience},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
