"""GET /clubs/{club_id}/posts: the posts of a Club's chat, newest first. For
older ones, pass the last one's id as before while has_more is true.

Usage: python3 list_club_posts.py <club_id>
"""

import json
import sys

from anywhere import call, club_path

if len(sys.argv) < 2:
    sys.exit("usage: python3 list_club_posts.py <club_id>")
club = sys.argv[1]
result = call("GET", club_path(club, "posts"), query={"limit": 20})
print(json.dumps(result, ensure_ascii=False, indent=2))
