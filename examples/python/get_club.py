"""GET /clubs/{club_id}: a Club: its card, who may open it, and its places in
order. To its editors, the revision every edit names.

Usage: python3 get_club.py <club_id>
"""

import json
import sys

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 get_club.py <club_id>")
club = sys.argv[1]
result = call("GET", club_path(club))
print(json.dumps(result, ensure_ascii=False, indent=2))
