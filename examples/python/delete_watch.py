"""DELETE /watches/{watch_id}: stop a watch. The events it fired stay in list_events."""

import json
import sys
from urllib.parse import quote

from anywhere import call

if len(sys.argv) != 2:
    sys.exit("usage: python3 delete_watch.py <watch_id>")
result = call("DELETE", "/watches/" + quote(sys.argv[1], safe=""))
print(json.dumps(result, ensure_ascii=False, indent=2))
