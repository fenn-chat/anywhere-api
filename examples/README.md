# Examples

One example per operation of the API, in three languages:

- **curl** (`curl/`): bash and curl 7.76 or later;
- **Python** (`python/`): Python 3.9 or later, its standard library alone;
- **TypeScript** (`typescript/`): Node.js 22.18 or later, which runs
  TypeScript as is, without packages.

Each reads the personal token from `ANYWHERE_TOKEN`
([getting a token](../README.md#getting-a-token)). From this folder:

```shell
export ANYWHERE_TOKEN=anyw_pat_…
./curl/get_me.sh
python3 python/get_me.py
node typescript/get_me.ts
```

By default, `get_current_location` returns the last known location. For your
own location, pass `--fresh` to request an update, for example
`./curl/get_current_location.sh --fresh`. If the fix is less than a minute
old, the server returns it immediately. Otherwise the call can take longer
because the server contacts your phone and waits up to 20 seconds. Check
`coordinate.at` for the measurement time. If the phone doesn't answer,
you still get the last known fix.

To report a bug or request a feature, run `submit_feedback` with the exact
message the person approved as one quoted argument. This sends the message
to Anywhere and returns a `report_id`. Set `ANYWHERE_IDEMPOTENCY_KEY` to a
new UUID before sending and reuse it for retries of that same report.
If you omit it, each run generates a new key.

The ones for one place take its id, which `list_places` gives:
`./curl/get_place.sh <place_id>`, `python3 python/get_place.py <place_id>`,
`node typescript/get_place.ts <place_id>`; the same for `update_place`,
`remove_place` and `list_place_visits`. The curl examples for visits, trips
and history take an optional range: `./curl/list_visits.sh 2026-10-01 2026-10-08`.

`correct_visit` takes the ID of one of your own visits from `list_visits`
and the destination ID from `list_places`. Run
`./curl/correct_visit.sh <visit_id> <destination_place_id>` to change where
that visit was recorded. The answer gives the corrected visit. The
[visit correction guide](../README.md#correct-a-visit) also shows how to
supply a destination that is missing from the map.

The `add_place`, `update_place` and `remove_place` examples change a saved
place on the map. The person sees each change in the app and can undo it.

The polyline examples draw a waterfront walk, list active lines, read one line, rename it, and remove it. Pass the returned ID to `get_polyline`, `update_polyline`, and `remove_polyline`. Set `ANYWHERE_IDEMPOTENCY_KEY` to a UUID and reuse it when retrying the same creation.

The tag examples `create_tag`, `update_tag` and `remove_tag` change the
person's own tags for real. The last two take the tag id returned by
`create_tag` or `list_tags` (the standard tags `favorite` and `wantToGo` are
neither renamed nor removed). Tag changes have no Undo action; deleting a
tag keeps its places.

The Club examples make, change and delete a Club for real: `create_club`
prints its id, which the others take, or its tag (`@canalsunday`). Those that
[always ask the person](../README.md#make-a-club) print what would happen
first. The Python and TypeScript ones then wait for a yes in the terminal. The
curl ones change nothing until their last argument says what the person was
shown and agreed to. The curl ones for an edit also take the Club's revision,
from `get_club`.

The watch examples register a watch on a friend's arrival at one of the
person's places (`create_watch <person_id> <place_id>`, with ids from
`list_friends` and `list_places`), list the watches, read what fired
(`list_events [after]`, which prints the cursor to pass next time) and stop
a watch (`delete_watch <watch_id>`).
[Get a callback when someone arrives or leaves](../README.md#get-a-callback-when-someone-arrives-or-leaves).

The `open_map` examples use a camera. To show a line instead, send its
`polyline_id` as the only map target. A tap opens that line and its details.
[Map view examples](../README.md#show-map-results-on-your-phone). `sent` means the push
service accepted at least one notification; `unavailable` means no usable
push target was found. Neither confirms that the app opened.

The Python and TypeScript examples share a small client,
[`python/anywhere.py`](python/anywhere.py) and
[`typescript/anywhere.ts`](typescript/anywhere.ts): the token's header,
errors as `AnywhereError` with the API's code and details, pages followed
through `next_cursor`, a yes asked where the API wants one, and, in
TypeScript, the answers' types. Copy it into your own
project as a start.

`ANYWHERE_API_URL`, if set, replaces the API's address
(`https://api.anywhere.place/api/v1`). Every example here was run against this
version of the API.

Read your chats with `list_conversations`, then pass a returned id to
`list_messages` to read that conversation’s retained history. The conversation
list also accepts a person id to find chats with that member. `send_message`
sends a text in that conversation as the person (its second argument, or the
example's own words): its members are notified, so run it only on a
conversation of your own.
