#!/usr/bin/env bash
# GET /clubs/{club_id}/posts: the posts of a Club's chat, newest first. For
# older ones, pass the last one's id as before while has_more is true.
# Usage: ./list_club_posts.sh <club_id>
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CLUB=$(jq -rn --arg id "${1:?usage: ./list_club_posts.sh <club_id>}" '$id | @uri')

curl -sS --fail-with-body -w '\n' -G "$API/clubs/$CLUB/posts" \
  --data-urlencode "limit=20" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN"
