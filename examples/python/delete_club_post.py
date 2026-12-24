"""DELETE /clubs/{club_id}/posts/{post_id}: deletes a post with its reactions,
for everyone and for good. It always asks the person.

Usage: python3 delete_club_post.py <club_id> <post_id>
"""

import json
import sys

from anywhere import call_after_yes, club_path

if len(sys.argv) < 3:
    sys.exit("usage: python3 delete_club_post.py <club_id> <post_id>")
club = sys.argv[1]
post_id = sys.argv[2]
result = call_after_yes("DELETE", club_path(club, "posts", post_id))
print(json.dumps(result, ensure_ascii=False, indent=2))
