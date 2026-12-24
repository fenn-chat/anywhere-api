"""POST /clubs/{club_id}/reviews/{thing_id}: sends a person at Anywhere the
one answer an editor may give about something under review, by its id in
get_club's under_review. It always asks the person.

Usage: python3 reply_to_club_review.py <club_id> <thing_id> [text]
"""

import json
import os
import sys
import uuid

from anywhere import call_after_yes, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 reply_to_club_review.py <club_id> <thing_id> [text]")
club = sys.argv[1]
thing_id = sys.argv[2]
text = sys.argv[3] if len(sys.argv) > 3 else "It is a restaurant, open to everyone."
result = call_after_yes(
    "POST",
    club_path(club, "reviews", thing_id),
    body={"text": text},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
