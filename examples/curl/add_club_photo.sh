#!/usr/bin/env bash
# POST /clubs/{club_id}/photos: brings a photo to a Club, from a public https
# address or from a file of up to 5 MB. Then use its id: in edit_club_places,
# update_club or post_to_club.
# Usage: ./add_club_photo.sh <club_id> <https address or file>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./add_club_photo.sh <club_id> <https address or file>}" '$id | @uri')
PHOTO="${2:?usage: ./add_club_photo.sh <club_id> <https address or file>}"

add() {
  curl -sS --fail-with-body -w '\n' -X POST "$API/clubs/$CLUB/photos" \
    -H "Authorization: Bearer $ANYWHERE_TOKEN" \
    -H "Content-Type: application/json" \
    -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
    -d "$1"
}

case "$PHOTO" in
  https://*) add "$(jq -cn --arg url "$PHOTO" '{$url}')" ;;
  *)
    # The address takes the file as it is, without your token: it is good for 15 minutes.
    upload=$(add '{}' | jq -r '.upload.url')
    curl -sS --fail-with-body -w '\n' -T "$PHOTO" "$upload"
    ;;
esac
