"""POST /clubs/{club_id}/posts: posts in a Club's chat, under the person's own
name. It always asks them, with the exact words.

Usage: python3 post_to_club.py <club_id> [text]
"""

import json
import os
import sys
import uuid

from anywhere import call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 post_to_club.py <club_id> [text]")
club = sys.argv[1]
text = sys.argv[2] if len(sys.argv) > 2 else "Coffee is on me this Sunday."
result = call_after_yes(
    "POST",
    club_path(club, "posts"),
    body={"text": text},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
