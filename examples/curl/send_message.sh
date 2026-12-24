#!/usr/bin/env bash
# POST /conversations/{conversation_id}/messages: sends a text in one of the
# person's chats, as them: its members read it under the person's name and
# are notified. Send only what the person asked for. A retry with the same
# Idempotency-Key answers the first message again, sent once.
# Usage: ./send_message.sh <conversation_id> [text]
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
: "${1:?usage: ./send_message.sh <conversation_id> [text]}"
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"
CONVERSATION=$(jq -rn --arg id "$1" '$id | @uri')

curl -sS --fail-with-body -w '\n' -X POST "$API/conversations/$CONVERSATION/messages" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -n --arg text "${2:-On my way, there in ten minutes}" '{text: $text}')"
