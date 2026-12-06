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

The `open_map` examples use a camera. To show a line instead, send its
`polyline_id` as the only map target. A tap opens that line and its details.
[Map view examples](../README.md#show-map-results-on-your-phone). `sent` means the push
service accepted at least one notification; `unavailable` means no usable
push target was found. Neither confirms that the app opened.

The Python and TypeScript examples share a small client,
[`python/anywhere.py`](python/anywhere.py) and
[`typescript/anywhere.ts`](typescript/anywhere.ts): the token's header,
errors as `AnywhereError` with the API's code, pages followed through
`next_cursor`, and, in TypeScript, the answers' types. Copy it into your own
project as a start.

`ANYWHERE_API_URL`, if set, replaces the API's address
(`https://anywhere.place/api/v1`). Every example here runs against the
API in Anywhere's own tests.

Read your chats with `list_conversations`, then pass a returned id to
`list_messages` to read that conversation’s retained history. The conversation
list also accepts a person id to find chats with that member. `send_message`
sends a text in that conversation as the person (its second argument, or the
example's own words): its members are notified, so run it only on a
conversation of your own.
