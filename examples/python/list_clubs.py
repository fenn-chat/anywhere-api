"""GET /clubs: the person's own Clubs, in their order. With words, theirs that
match, then public ones: say who made one before you offer to subscribe the
person.

Usage: python3 list_clubs.py [query]
"""

import json
import sys

from anywhere import call

query = sys.argv[1] if len(sys.argv) > 1 else ""
result = call("GET", "/clubs", query={"query": query} if query else None)
print(json.dumps(result, ensure_ascii=False, indent=2))
