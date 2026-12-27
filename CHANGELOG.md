# Changelog

The agent API's changes, newest first. The version is `info.version` in
[`openapi.json`](openapi.json); paths stay under `/v1` while every change is
compatible.

## 2.17.0

- **The old addresses answer the same (2026-12-27).** An agent connected at
  `https://anywhere.place` or `https://anywhere.fenn.chat` has Clubs, `fresh` and
  `submit_feedback` there, with the sign-in and the key it has.
- **Clubs need no permission of their own.** Any agent the person connected, with
  a key too, manages their Clubs from its first call. `403 clubs_not_allowed`
  now says that they stopped it.
- **A Club is its maker's at once**, in Your Clubs, on their map and among their
  chats. `subscribe_club` asks nothing about a Club they made, and answers
  `unchanged` for one they have already.

## 2.16.0

- `get_current_location` accepts `fresh: true` for your own location.
  A fix under one minute old needs no push. Older fixes can take longer
  to refresh because Anywhere contacts your phone. Check `coordinate.at`
  if the phone does not answer.
- `submit_feedback` lets an agent [report a bug or request a feature](README.md#report-a-bug-or-request-a-feature)
  on your behalf. It sends the text you approve and returns a report ID.

## 2.15.1

- **What a client reads as it connects.** MCP's `initialize` gives the server's
  name, icon and version, and says how to use the map and the Clubs, in the
  revision the client asks for: `2025-11-25`, `2025-06-18` or `2024-11-05`. Each
  tool says what it answers (`outputSchema`). An argument a tool does not take
  is a failed call that says what to change (`isError`), no protocol error.
- **Answers as this page says them.** A place brought from Google Maps has the
  `origin` `import`. In one of Fenn's answers, a list or a card comes with the
  words it stands for, in a `text` block. A trip is listed once it has ended.
- **Android calendars.** A calendar event's `provider` can be `android`.
- **Photos and files of chats** open at the address `list_messages` gives, as a
  group's photo does. An address lasts an hour, needs no token, and stops when
  the account can no longer read the message.

## 2.15.0

- **A new address (2026-12-24).** The API is at `https://api.anywhere.place`:
  REST under `/api/v1`, MCP at `/mcp`, `/claude/mcp` and `/grok/mcp`, and its
  sign-in. `https://anywhere.place` and `https://anywhere.fenn.chat` keep
  answering the agents connected there, with 2.14.0: no Clubs, and no access key
  made in today's app. [How to move](README.md#the-old-address).
- **Clubs.** An agent can [make a Club](README.md#make-a-club), a collection
  of places, lines and areas the person shows on Anywhere's map, and run it
  with 24 new tools: its places, times and photos, who can open it, its chat,
  its Insights and its reviews. It can also find public Clubs and subscribe
  the person.
- **Asking the person.** `tools/list` says when each tool asks them
  (`_meta["anywhere/asks"]`). What asks each time is refused with
  `409 confirmation_required` until `confirmed` says what they were shown.
- **Existing connections** read Clubs. They change them once the person
  allows it on their phone (`403 clubs_not_allowed`, with the link).
- **Error details.** An error can have `details`, which say its message in
  fields.
- **Every friend.** `list_friends` also lists friends who share nothing, with
  both levels `off`: an agent can name them in a Club.
- **Limits.** `429 quota_exceeded` says which limit is reached and, in
  `details.retry_at` and `Retry-After`, when it resets. This page said that
  refused calls and retries were not counted. They are.
- **Body limit.** A request body takes up to 512 KiB. This page said 32 KiB.
- **Answers.** The new address sends no `ETag` and answers no `304`. Too many
  tags, or an unknown one, on a place is `400 invalid_request`. What is switched
  off or down for now is `503 unavailable`. The
  [table of errors](README.md#errors) is the new address's.

## 2.14.0

- **Confirm a saved venue.** Pass `confirm: true` to
  [`update_place`](README.md#confirm-the-days-places) on the existing ID,
  alone or alongside edits. This includes imported places and screenshots.
  A name alone still confirms only a visited place.
- **Prevent duplicate pins.** If no place matches and a pending pin has
  the same normalized name within 100 m, `add_place` now returns
  `409 confirmation_required`. Verify and update the original pin.

## 2.13.1

- **Feedback (2026-12-13)**. We withdrew the feedback operation added in
  2.13.0. Testers can shake their phone or use **Settings → Send feedback**
  in the TestFlight app.

## 2.12.0

- **Nights (2026-12-09)**: a visit says the nights slept there during it
  (`nights`, on every visit of `list_visits`, `get_history` and
  `correct_visit`): 0 for a daytime visit, the count so far while it goes
  on, null when its place is gone. A night is a 3 a.m., in the place's own
  time, that a visit of four hours or more covers: being somewhere at
  3 a.m. for an hour is not sleeping there. A place's `nights` counts them
  the same way, over all the person's history. So "how many nights did I
  sleep at X" is the place's `nights`, and nights in a period, or away from
  home, are the visits' added up over `list_visits` with `from` and `to`.

## 2.11.0

- **Stay (2026-12-09)**: a place's `label` can be `stay`: a place the person
  sleeps at that is not their main home, such as a hotel, a rental, family's
  or a friend's. `home` is their main home alone. Their phone guesses both
  first, from where they sleep and for how many nights (`nights`), and their
  own word wins: `update_place` (`PATCH /places/{place_id}`) takes
  `label: "stay"` on a place they have been to, and `home` to make one their
  home. Wherever a place answers its label, it can be `stay`: a place, a
  visit's or a trip's, the current location, a friend's, a watch event's.

## 2.10.0

- **Watches (2026-12-07)**: `create_watch` (`POST /watches`) registers a
  callback for when someone arrives at, or leaves, a place or a geofence:
  the person, or a friend whose sharing already gives the person their
  location. One call says who, where, an arrival or a departure, once or at
  every stay, from when (`starts_at`) and until when (`expires_at`, always
  given, 30 days ahead at most), with a note and an optional action to act
  on. A watch fires on the stays the person's phone confirms, never on a
  drive-by. `list_watches` (`GET /watches`) and `delete_watch`
  (`DELETE /watches/{watch_id}`) list and stop them; a person has 5 at once.
- **Events**: what fires goes to the agent, never into the app:
  `list_events` (`GET /events`) reads the connection's inbox from a cursor,
  kept 30 days, and a watch with a `callback_url` also POSTs each event
  there, signed (`Anywhere-Signature`).
  [Get a callback when someone arrives or leaves](README.md#get-a-callback-when-someone-arrives-or-leaves).
- Existing personal and OAuth tokens have them immediately. Registering and
  deleting a watch count as changes.

## 2.9.0

- **Confirm a place (2026-12-07)**: a place the person has been to whose
  venue is only guessed shows a yellow "?" on their map
  (`unconfirmed: true`, `GET /places?status=unconfirmed`). `update_place`
  (`PATCH /places/{place_id}`) with its `name` now confirms it: by the name
  it shows when the guess is right (this changed nothing before), by the
  right name otherwise. A place already confirmed, or never in doubt,
  answers `unchanged` as before.
  [Confirm the day's places](README.md#confirm-the-days-places).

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
- **Poke (2026-12-06)**: Poke connects with browser sign-in at `/mcp`,
  with no access key: [Poke](mcp/poke.md). The authorization server now has
  a `registration_endpoint` (RFC 7591) for hosts that sign in only as a
  registered client: it hands the hosts Anywhere connects their own client
  id, and registers no other. `GET` and `DELETE` on an MCP URL still answer
  405; the error now says to send JSON-RPC messages with `POST`.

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
