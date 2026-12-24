"""POST /clubs/{club_id}/photos: brings a photo to a Club, from a public https
address or from a file of up to 5 MB. Then use its id: in edit_club_places,
update_club or post_to_club.

Usage: python3 add_club_photo.py <club_id> <https address or file>
"""

import json
import os
import sys
import urllib.request
import uuid

from anywhere import call, club_path

if len(sys.argv) != 3:
    sys.exit("usage: python3 add_club_photo.py <club_id> <https address or file>")
club, photo = sys.argv[1:]
is_address = photo.startswith("https://")
result = call(
    "POST",
    club_path(club, "photos"),
    body={"url": photo} if is_address else {},
    headers={"Idempotency-Key": os.environ.get("ANYWHERE_IDEMPOTENCY_KEY") or str(uuid.uuid4())},
)
if not is_address:
    # The address takes the file as it is, without your token: it is good for 15 minutes.
    with open(photo, "rb") as file:
        request = urllib.request.Request(result["upload"]["url"], method="PUT", data=file.read())
    with urllib.request.urlopen(request, timeout=60) as response:
        result = json.load(response)
print(json.dumps(result["photo"], indent=2))
