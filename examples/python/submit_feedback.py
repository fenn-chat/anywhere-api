"""POST /feedback sends an approved bug report or feature request to Anywhere.
Reuse ANYWHERE_IDEMPOTENCY_KEY when retrying the same report."""

import os
import sys
import uuid

from anywhere import call

if len(sys.argv) != 2 or not sys.argv[1].strip():
    sys.exit('usage: python3 submit_feedback.py "message"')
result = call(
    "POST",
    "/feedback",
    body={"message": sys.argv[1]},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
print(f"{result['outcome']} {result['report_id']}")
