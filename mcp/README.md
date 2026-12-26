# Connecting an MCP client

Anywhere's MCP server gives connected agents access to the person's map.
ChatGPT, Claude, Claude Code, Muse, Grok Bot and Poke use browser OAuth; other MCP clients can
use the same personal access key as the REST API.

| | |
|---|---|
| URL | `https://api.anywhere.place/mcp` |
| Transport | Streamable HTTP: stateless, answers in JSON, `POST` only (no event stream to open, no session) |
| Authentication | The header `Authorization: Bearer anyw_pat_…` ([get a token](../README.md#getting-a-token)) |
| OAuth | ChatGPT, Muse and Poke use `/mcp`; Claude and Claude Code use `/claude/mcp`; Grok Bot uses `/grok/mcp`. Browser sign-in, PKCE S256 and rotating refresh tokens. |

Guides: [ChatGPT](chatgpt.md) · [Claude](claude.md) · [Muse](muse.md) ·
[Grok Bot](grok-bot.md) · [Grok](grok.md) · [Poke](poke.md). Other MCP clients: below.

`https://anywhere.place/mcp` is [the old address](../README.md#the-old-address),
without Clubs, `fresh` or `submit_feedback`. ChatGPT's plugin and the listing in Claude's directory still
open it.

## Tools

| Tool | What it does | Hints |
|---|---|---|
| `get_me` | Who the person is (name, time zone), this token's limits and usage | read-only |
| `list_places` | Searches the person's places: by tag, words, box, distance, change time | read-only |
| `get_place` | One place: tags, label, note, origin, visit stats | read-only |
| `add_place` | Saves a venue, merges a match or returns `confirmation_required` for an ambiguous pending pin | changes the map, destructive |
| `recommend_places` | Recommends places or events from what you know of the person; kept only once checked (found, near, new, relevant) | shows to the person, never saved |
| `update_place` | [Confirms a place](../README.md#confirm-the-days-places) or edits its name, position, address, category, tags, note, label or rating | changes the map, destructive |
| `remove_place` | Takes a saved place off the map | changes the map, destructive |
| `list_visits` | Visits, each with the nights slept there: in a range, to a place, or in a box | read-only |
| `correct_visit` | Moves one of your visits to the correct venue or a place on your map | changes visit history, destructive |
| `list_trips` | Trips: when, from where to where, how, how far | read-only |
| `get_history` | Visits and trips as one timeline | read-only |
| `get_current_location` | Last reported location. Use `fresh: true` to contact your own phone or `person_id` for a friend's shared location | read-only |
| `submit_feedback` | [Send a bug report or feature request](../README.md#report-a-bug-or-request-a-feature) to Anywhere | always asks |
| `open_map` | Sends a notification that opens a specified camera view, a place (`place_id`), or a line (`polyline_id`) with its panel, in Anywhere | sends a notification |
| `add_polyline` | Draws a named line through supplied points, with an expiry and a private app link | changes the map |
| `get_polyline` | Reads one active line, including its points and linked places | read-only |
| `list_polylines` | Lists active line summaries with length and link, newest change first | read-only |
| `update_polyline` | Changes a line’s name, description, color, points, linked places or expiry | changes the map, destructive |
| `remove_polyline` | Deletes a line and keeps its linked places | changes the map, destructive |
| `list_friends` | Every friend, with what each shares and their available shared locations | read-only |
| `list_calendar_events` | Own or shared calendar events, by time range; optional `person_id` | read-only |
| `list_conversations` | Your chats, optionally filtered by `person_id` | read-only |
| `list_messages` | A chat's retained message history, newest first | read-only |
| `send_message` | Sends a text in one of your chats, as you | sends a message to its members |
| `list_tags` | The tags: the standard favorite and wantToGo, then the person's own | read-only |
| `create_tag` | Creates a tag of the person's own | changes the map |
| `update_tag` | Renames a tag of the person's own | changes the map, destructive |
| `remove_tag` | Deletes a tag of the person's own while keeping its places | changes the map, destructive |
| `create_watch` | Registers a callback for when someone arrives at, or leaves, a place or a geofence | registers a callback |
| `list_watches` | Who and what is watched, until when and why | read-only |
| `delete_watch` | Stops a watch | stops a callback, destructive |
| `list_events` | The events this connection's watches fired, oldest first, from a cursor | read-only |
| `list_clubs` | The person's Clubs, and public ones that match a search | read-only |
| `get_club` | A Club, its places in order and what each shows | read-only |
| `list_club_posts` | The posts of a Club's chat, newest first | read-only |
| `get_club_stats` | A Club's Insights: views, subscribers, its past seven days | read-only |
| `create_club` | Make a private Club, whole in one call | changes Clubs |
| `update_club` | Change a Club's name, tag, description, colors, icon, cover or messages | changes a Club, with Undo |
| `edit_club_places` | Add, change, remove and order a Club's places, lines and areas in one transaction | changes a Club, with Undo; asks before it removes, destructive |
| `set_club_time` | Put a wait, a countdown, a program or an end on a place | changes a Club, with Undo |
| `add_club_photo` | Bring a photo to a Club, from an address or a file | changes a Club |
| `undo_club_edit` | Take back one edit of a Club, for 30 days | changes a Club, destructive |
| `publish_club` | Make a Club public | always asks, destructive |
| `set_club_access` | Change who can open a Club | always asks, destructive |
| `invite_contributor` | Ask a friend to help with a Club | always asks |
| `remove_contributor` | Remove a contributor | always asks, destructive |
| `post_to_club` | Post in a Club's chat | always asks |
| `delete_club_post` | Delete a post | always asks, destructive |
| `reply_to_club_review` | Answer about something reports hid, once | always asks |
| `appeal_club_suspension` | Appeal a Club's suspension, once | always asks |
| `prepare_club_live` | Get the person's live location in their Club ready for their tap | starts nothing |
| `stop_club_live` | Take the person's live location off their Club | stops a live location, destructive |
| `subscribe_club` | Subscribe the person to a Club | always asks |
| `update_club_preferences` | Show a Club on the map, join its chat or move it in Your Clubs | changes the person's Clubs |
| `unsubscribe_club` | Take a Club from the person's own | changes the person's Clubs |
| `delete_club` | Delete a Club for everyone | always asks, destructive |

Each tool is the REST operation of the same name in
[`openapi.json`](../openapi.json): the same inputs (a place's id is the
argument `place_id`, the `Idempotency-Key` header the argument
`idempotency_key`), answers, limits and errors. A call that fails is a tool
result marked `isError`, whose text is the API's error,
`{ "error": { "code", "message" } }`. Activity lists every call that reads or changes the person's data. Reads
stay silent. The person can undo saved-place changes in the app.
Tag changes, labels, visited-place renames and visit corrections have no Undo action. Change the map within
their request, including a standing
request to keep their important places current. See
[the agent setup and maintenance workflow](../README.md#set-up-your-agent)
for seeding home, work and other known places, and
[showing results on the phone](../README.md#show-map-results-on-your-phone)
for what the current API can display.

To [draw a temporary map line](../README.md#draw-a-temporary-map-line), call
`add_polyline` with 2–500 ordered points and reuse the same `idempotency_key`
on retries. Return its private `url`. Creation can notify the person. Use
`open_map` with the `polyline_id` when they ask for another notification.
Line reads, updates and removals appear in Activity without a push.
Use `update_polyline` to rename the line. The person can edit its note on their phone. Read the current
`description` before updating it so you preserve their edits.

To [make a Club](../README.md#make-a-club), call `create_club` with all its
places, then name its `revision` in each edit. A Club tool marked “always asks”
returns `confirmation_required` until `confirmed` says what you showed
them. Once connected, an agent manages the person's Clubs until they stop it
in the app: a change is then refused with `clubs_not_allowed`.

**A fresh location can take longer because Anywhere has to reach your
phone.** Call `get_current_location` with `{"fresh": true}` when you need
a new reading. A fix less than a minute old returns immediately without
a push. Otherwise Anywhere sends a silent location push and waits up to
20 seconds. If the phone does not answer, the last known fix comes back.
Check `coordinate.at` before describing it as current. Omit `fresh` for
the usual immediate read. Only your own phone can be refreshed.

Use `submit_feedback` only when the person asks, with a `message` they
approved and a unique `idempotency_key`. Reuse both on retry. The returned
`report_id` identifies their submission. The private inbox stays closed to MCP.

Location, visit, trip and history reads also accept `person_id`. Shared
data follows current sharing levels and blocks; chats require current
membership. Existing tokens have these reads automatically, and
[`send_message`](../README.md#send-a-message), which sends a text in a chat
as the person: only at their request. See
[Correct a visit](../README.md#correct-a-visit) for both ways to identify
the venue when correcting your own history.

## Check the connection

The tools the server offers, with your token (`ANYWHERE_TOKEN`):

```bash
curl -sS --fail-with-body https://api.anywhere.place/mcp \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 1, "method": "tools/list"}'
```

And one call of a tool:

```bash
curl -sS --fail-with-body https://api.anywhere.place/mcp \
  -H "Authorization: Bearer $ANYWHERE_TOKEN" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc": "2.0", "id": 2, "method": "tools/call", "params": {"name": "get_me", "arguments": {}}}'
```

A wrong or revoked token is answered `401` before any MCP. Without a token,
`/mcp` lists its tools and asks to sign in when one is called, while
`/claude/mcp` and `/grok/mcp` answer `401` at once.

## Claude Code

With OAuth, no token: add Claude's URL, then run `/mcp` in Claude Code,
choose Anywhere and **Authenticate**, as [Claude](claude.md#claude-code-and-your-own-apps) says.

```shell
claude mcp add --transport http --scope user anywhere https://api.anywhere.place/claude/mcp
```

Or with a personal token:

```shell
claude mcp add --transport http --scope user anywhere https://api.anywhere.place/mcp \
  --header "Authorization: Bearer $ANYWHERE_TOKEN"
```

## Claude on the web, desktop and phone

Claude's connectors sign in with OAuth, without a token: add
`https://api.anywhere.place/claude/mcp` as a custom connector, as
[Claude](claude.md) says.

## Cursor

In `~/.cursor/mcp.json` (your own, never a project's, which may be
committed):

```json
{
  "mcpServers": {
    "anywhere": {
      "url": "https://api.anywhere.place/mcp",
      "headers": { "Authorization": "Bearer anyw_pat_…" }
    }
  }
}
```

## VS Code

In `.vscode/mcp.json`, or your user configuration (MCP: Open User
Configuration). VS Code asks for the token once and keeps it in its secret
storage:

```json
{
  "inputs": [
    { "type": "promptString", "id": "anywhere-token", "description": "Anywhere personal token", "password": true }
  ],
  "servers": {
    "anywhere": {
      "type": "http",
      "url": "https://api.anywhere.place/mcp",
      "headers": { "Authorization": "Bearer ${input:anywhere-token}" }
    }
  }
}
```

## Codex

The Codex CLI, its IDE extension and the ChatGPT desktop app share
`~/.codex/config.toml`: see [ChatGPT](chatgpt.md#codex).

## OpenClaw and any other client

Give the client the URL, the Streamable HTTP transport (sometimes named
`http` or `streamable-http`) and the header `Authorization` with the value
`Bearer anyw_pat_…`, kept the way the client keeps secrets. For OpenClaw:
`openclaw mcp add anywhere --url https://api.anywhere.place/mcp --transport streamable-http`,
then the header in its MCP settings. A client that can only launch local
servers reaches Anywhere through [mcp-remote](https://www.npmjs.com/package/mcp-remote),
a local bridge, with the header as its `--header` argument.
