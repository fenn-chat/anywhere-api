"""POST /clubs/{club_id}/undo: takes back one edit, by the edit_id it
answered, up to 30 days later. What changed elsewhere since stays.

Usage: python3 undo_club_edit.py <club_id> <edit_id>
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 undo_club_edit.py <club_id> <edit_id>")
club = sys.argv[1]
edit_id = sys.argv[2]
result = call(
    "POST",
    club_path(club, "undo"),
    body={"edit_id": edit_id},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
