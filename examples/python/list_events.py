"""GET /events: what this connection's watches fired, oldest first.

Keep the cursor printed last and pass it next time to read only what is new.

Usage: python3 list_events.py [after]
"""

import json
import sys

from anywhere import call

query = {"after": sys.argv[1]} if len(sys.argv) > 1 else {}
events = []
while True:
    page = call("GET", "/events", query)
    events += page["events"]
    if not page["has_more"]:
        break
    query["after"] = page["cursor"]
print(json.dumps({"events": events, "cursor": page["cursor"]}, ensure_ascii=False, indent=2))
