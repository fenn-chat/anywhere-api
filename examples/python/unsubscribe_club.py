"""DELETE /clubs/{club_id}/subscription: takes a Club from the person's own
and from their map. Places they kept stay.

Usage: python3 unsubscribe_club.py <club_id>
"""

import json
import sys

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 unsubscribe_club.py <club_id>")
club = sys.argv[1]
result = call("DELETE", club_path(club, "subscription"))
print(json.dumps(result, ensure_ascii=False, indent=2))
