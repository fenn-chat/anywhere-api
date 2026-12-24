"""GET /clubs/{club_id}/stats: how often a Club's places were opened, its
subscribers and its past seven days. For its editors alone.

Usage: python3 get_club_stats.py <club_id>
"""

import json
import sys

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 get_club_stats.py <club_id>")
club = sys.argv[1]
result = call("GET", club_path(club, "stats"))
print(json.dumps(result, ensure_ascii=False, indent=2))
