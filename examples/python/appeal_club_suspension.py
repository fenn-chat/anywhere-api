"""POST /clubs/{club_id}/appeal: sends a person at Anywhere the one appeal a
suspended Club has. It always asks the person.

Usage: python3 appeal_club_suspension.py <club_id> [text]
"""

import json
import os
import sys
import uuid

from anywhere import call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 appeal_club_suspension.py <club_id> [text]")
club = sys.argv[1]
text = sys.argv[2] if len(sys.argv) > 2 else "It is my own list. I say so in its description now."
result = call_after_yes(
    "POST",
    club_path(club, "appeal"),
    body={"text": text},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
