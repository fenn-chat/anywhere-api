"""POST /clubs/{club_id}/contributors: asks a friend (list_friends) to help
with a Club: once they accept, they edit its places and post. It always
asks the person.

Usage: python3 invite_contributor.py <club_id> <person_id>
"""

import json
import os
import sys
import uuid

from anywhere import call_after_yes, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 invite_contributor.py <club_id> <person_id>")
club = sys.argv[1]
person_id = sys.argv[2]
result = call_after_yes(
    "POST",
    club_path(club, "contributors"),
    body={"person_id": person_id},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
