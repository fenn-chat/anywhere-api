"""DELETE /clubs/{club_id}/contributors/{person_id}: takes the right to edit a
Club from somebody, or an invitation back. It always asks the person.

Usage: python3 remove_contributor.py <club_id> <person_id>
"""

import json
import sys

from anywhere import call_after_yes, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 remove_contributor.py <club_id> <person_id>")
club = sys.argv[1]
person_id = sys.argv[2]
result = call_after_yes("DELETE", club_path(club, "contributors", person_id))
print(json.dumps(result, ensure_ascii=False, indent=2))
