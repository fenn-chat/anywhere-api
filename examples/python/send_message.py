"""POST /conversations/{conversation_id}/messages: sends a text in one of the
person's chats, as them: its members read it under the person's name and are
notified. Send only what the person asked for.

A retry with the same Idempotency-Key answers the first message again, sent once.

Usage: python3 send_message.py <conversation_id> [text]
"""

import os
import sys
import uuid
from urllib.parse import quote

from anywhere import call

if len(sys.argv) < 2:
    sys.exit("usage: python3 send_message.py <conversation_id> [text]")
text = sys.argv[2] if len(sys.argv) > 2 else "On my way, there in ten minutes"
result = call(
    "POST",
    "/conversations/" + quote(sys.argv[1], safe="") + "/messages",
    body={"text": text},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
message = result["message"]
print(f"{result['outcome']} at {message['sent_at']}: {message['content']['text']}")
