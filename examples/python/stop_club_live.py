"""DELETE /clubs/{club_id}/live: takes the person's live location off their
Club now. What they share with friends stays the same.

Usage: python3 stop_club_live.py <club_id>
"""

import json
import sys

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 stop_club_live.py <club_id>")
club = sys.argv[1]
result = call("DELETE", club_path(club, "live"))
print(json.dumps(result, ensure_ascii=False, indent=2))
