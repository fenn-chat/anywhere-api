"""GET /watches: who and what is watched for this person, by any of their agents."""

import json

from anywhere import call

print(json.dumps(call("GET", "/watches")["watches"], ensure_ascii=False, indent=2))
