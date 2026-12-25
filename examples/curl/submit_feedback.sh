#!/usr/bin/env bash
# POST /feedback sends an approved bug report or feature request to Anywhere.
# Reuse ANYWHERE_IDEMPOTENCY_KEY when retrying the same report.
set -euo pipefail
: "${ANYWHERE_TOKEN:?set ANYWHERE_TOKEN to your personal token (anyw_pat_…)}"
if [[ $# -ne 1 || ! $1 =~ [^[:space:]] ]]; then
  echo 'usage: ./submit_feedback.sh "message"' >&2
  exit 2
fi
API="${ANYWHERE_API_URL:-https://api.anywhere.place/api/v1}"

curl -sS --fail-with-body -w '\n' -X POST "$API/feedback" \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: ${ANYWHERE_IDEMPOTENCY_KEY:-$(uuidgen)}" \
  -d "$(jq -n --arg message "$1" '{message: $message}')"
