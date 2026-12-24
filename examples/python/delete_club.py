"""DELETE /clubs/{club_id}: deletes a Club, its places and its chat, for
everyone and for good. It always asks the person.

Usage: python3 delete_club.py <club_id>
"""

import json
import sys

from anywhere import call_after_yes, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 delete_club.py <club_id>")
club = sys.argv[1]
result = call_after_yes("DELETE", club_path(club))
print(json.dumps(result, ensure_ascii=False, indent=2))
