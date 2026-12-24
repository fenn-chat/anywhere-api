"""PATCH /clubs/{club_id}: changes a Club's card, only in the fields sent. The
answer's edit_id takes it back with undo_club_edit.

Usage: python3 update_club.py <club_id>
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 update_club.py <club_id>")
club = sys.argv[1]
revision = call("GET", club_path(club))["club"]["revision"]
result = call(
    "PATCH",
    club_path(club),
    body={"revision": revision, "description": "Coffee, a slow walk and a picnic by the canal. Every Sunday from 10."},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
