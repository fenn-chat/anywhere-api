"""POST /clubs/{club_id}/live: gets the person's live location in their Club
ready, for 15, 60 or 120 minutes, and starts nothing: they open the
answer's live.url and tap.

Usage: python3 prepare_club_live.py <club_id> [minutes]
"""

import json
import os
import sys
import uuid

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 prepare_club_live.py <club_id> [minutes]")
club = sys.argv[1]
minutes = int(sys.argv[2]) if len(sys.argv) > 2 else 60
result = call(
    "POST",
    club_path(club, "live"),
    body={"minutes": minutes},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(json.dumps(result, ensure_ascii=False, indent=2))
