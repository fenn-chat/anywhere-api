# Changelog

The agent API's changes, newest first. The version is `info.version` in
[`openapi.json`](openapi.json); paths stay under `/v1` while every change is
compatible.

## 2.14.0

- **Confirm a saved venue.** Pass `confirm: true` to
  [`update_place`](README.md#confirm-the-days-places) on the existing ID,
  alone or alongside edits. This includes imported places and screenshots.
  A name alone still confirms only a visited place.
- **Prevent duplicate pins.** If no place matches and a pending pin has
  the same normalized name within 100 m, `add_place` now returns
  `409 confirmation_required`. Verify and update the original pin.

## 2.8.0

- **Edit a place where it is (2026-12-05)**: `update_place`
  (`PATCH /places/{place_id}`) takes `lat` and `lng` (together), `address`
  (`null` or blank clears it) and `category` for a saved place. A wrong pin
  moves; the place keeps its id, link, tags, note and visits, and the person
  can undo the edit. Removing a place to add it again is no longer the way
  to correct one. [A move or a corrected address](README.md#set-up-your-agent).
- **Send a message**: `send_message`
  (`POST /conversations/{conversation_id}/messages`) sends a text in a
  conversation the person belongs to, as them. Each send is recorded in
  Activity, notified to the person, and counts as a change.
  [Send a message](README.md#send-a-message).
- Existing personal and OAuth tokens have both immediately; no new token
  or reconnect is required.

## 2.7.0

- Agents can suggest places and upcoming events with `recommend_places` or `POST /recommendations`. Each suggestion includes its reason and evidence. The response identifies the accepted suggestions and explains each rejection. The person chooses which places to save.

## 2.6.0

- Agents can add, read, list, update and remove temporary lines on the person's map. Each line has an expiry and a private link. Pass its ID to `open_map` to show it on the person's phone.
- The note people edit on a line’s card is its API `description`. Use `update_polyline` to rename the line.

## 2.5.1

- **Limits (2026-11-23)**: a token makes 500 changes to the map a day (UTC),
  up from 200.
- A `429 quota_exceeded` says in its `message` which limit is reached, how
  much of it is used, when it resets (an ISO 8601 UTC time) and in how many
  seconds, so an agent that only reads the body (over MCP) can tell the
  person when to continue. The status, the code and `Retry-After` are
  unchanged. [Limits](README.md#limits).

## 2.5.0

- Agents can correct one recorded visit with `correct_visit`
  (`PATCH /visits/{visit_id}`). Give the destination's map ID or the
  venue's name and coordinates. The visit keeps its ID and times.
- `update_place` now accepts `name` for a visited pin. The new name
  appears on all visits at that pin. [Visit correction guide](README.md#correct-a-visit).

## 2.4.0

- **Friends' notices (2026-11-16)**: a message's `content` can be
  `{"type": "notice", "notice": "befriended"}`, the server's note in two
  people's conversation that they became friends. It has no text and no
  author but Anywhere: show it as the app says it ("You and Maya are now
  friends"), and never reply to it.

## 2.3.0

- **Chats and shared context (2026-11-06)**: `list_conversations` and
  `list_messages` read your chats and their retained message history.
- Location, visits, trips, history and calendar reads accept `person_id`.
  Friends' current sharing levels, blocks and conversation membership
  govern access on every call. Calendar availability stays redacted.
- `list_friends` includes calendar-only sharers and reports sharing levels.
  Shared calendar events have null provider and calendar metadata.
- Existing personal and OAuth tokens have these capabilities immediately;
  no new token or reconnect is required. Reads remain metered and recorded.

## 2.2.0

- **A place's link (2026-11-05)**: every `Place` has `url`,
  `/p/<id>`, which opens the place in Anywhere on
  the person's iPhone, its pin focused on the map with its panel, as a tap on
  it does. Give it to the person for the places you add, change or find.
- **Claude Code** signs in with OAuth at `/claude/mcp`, as Claude does:
  [Claude](mcp/claude.md#claude-code-and-your-own-apps).

## 2.1.0

- **Muse connection (2026-11-04)**: Muse can connect through browser OAuth with its own registered client,
  exact callbacks, PKCE and rotating refresh tokens. ChatGPT's existing
  client and personal-key connections remain supported.
- Added the [Muse setup guide](mcp/muse.md). Muse's copied app prompt no
  longer asks for a personal access key. A published Muse directory listing
  requires Meta's separate review.

- **A place on the phone**: `open_map` (`POST /map/open`) takes `place_id`, a
  place of the person's map: the notification opens that place's panel on
  the map, as a tap on its pin does. `camera` becomes optional with it (the
  place from 1 km overhead by default); one of the two is required. The
  answer echoes `place_id`; an unknown place is `404 place_not_found`.

## 2.0.0

Places move from a status and lists to tags. This change is not compatible,
and keeps the `/v1` paths: a client written for 1.x must follow it.

- **Tags**: a saved place has `tags`, its tag ids, in place of `status` and
  `list_ids`. Two tags are standard, and every person has them: `favorite`
  (shown as Love) and `wantToGo`; the others are the person's own, private.
- **Places**: `list_places` filters by `tag` (a tag id) in place of
  `list_id` and the `favorite` and `wantToGo` values of `status`, which keeps
  `saved` (now: without a tag) and `unconfirmed`. `add_place` takes `tags` in
  place of `status`; `update_place` takes `add_tags` and `remove_tags` in
  place of `status`, `add_to_lists` and `remove_from_lists`: loving a place
  is adding `favorite`. A venue saved again keeps its tags and takes the
  request's (`outcome: merged`), in place of the stronger status.
- **Tag operations**: `GET /tags`, `POST /tags`, `PATCH /tags/{tag_id}` and
  `DELETE /tags/{tag_id}` (MCP `list_tags`, `create_tag`, `update_tag`,
  `remove_tag`) replace the list operations. Listing includes the standard
  tags first (`standard: true`), which are neither renamed nor removed
  (`409 standard_tag`).
- **Errors**: `tag_not_found`, `tag_deleted` and `too_many_tags` replace
  `list_not_found`, `list_deleted` and `too_many_lists`.

## 1.2.0

- **Agents by name**: a connection's `agent` is `chatgpt`, `claude`, `grok`
  or `other`. Claude now has its own name; Meta Muse is no longer one, and
  its tokens no longer connect.

## 1.1.0

- **Phone map views**: `POST /map/open` and MCP `open_map` send a notification
  that opens Anywhere at a specified camera when the person taps it. The
  response distinguishes a push accepted for sending from an unavailable
  device. An `Idempotency-Key` makes retries safe.
- Documented how agents add already-known important places (including home
  and work), maintain place notes as they learn new information, and prefer
  map views on the person's phone.
- **Friends**: `GET /friends` and MCP `list_friends` read active friends and
  the current locations they share with the person, respecting sharing
  revocations and blocks.
- **Calendar**: `GET /calendar/events` and MCP `list_calendar_events` read
  the owner's mirrored calendar events, deduplicated and paged, with time
  ranges, notes, location text and availability. Calendars remain read-only.
- **Map editing**: read and change place ratings and custom list membership;
  list, create, rename and delete custom lists; filter places by `list_id`.

## 1.0.0

The first version: REST at `/api/v1` and MCP at
`/mcp`, over one contract, with one personal token
made in the app.

- **Places**: search the map (`status`, `q`, `bbox`, `near` and `radius_m`,
  `updated_since` with removed ids), read a place, save one (with an
  `Idempotency-Key`, never twice for the same venue), change its status,
  note, name or label, take it off the map.
- **History**: every visit and trip, in ranges `[from, to)`, by place or box,
  and the two as one timeline.
- **Location**: where the person is now.
- **Person**: name, time zone, the token's limits and usage.
- Limits per token: 1,000 calls a day, 60 a minute, 200 changes to the map a
  day. Cursor pages of up to 200 items; ETags on every read.
- Every call that reads or changes the person's places, history or location
  is recorded and told to them; every change can be undone in the app.
