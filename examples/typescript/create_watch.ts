// POST /watches: tell me, once, when a friend arrives at one of my places.
// The friend (list_friends) must share their location with the person; the
// place is one from list_places. Every watch ends: here in 7 days. Read what
// fires with list_events.ts.
// Usage: node create_watch.ts <person_id> <place_id>
import { call, type WatchWriteResult } from "./anywhere.ts";

const [personId, placeId] = process.argv.slice(2);
if (!personId || !placeId) throw new Error("usage: node create_watch.ts <person_id> <place_id>");

const result = await call<WatchWriteResult>("POST", "/watches", {
  body: {
    person_id: personId,
    place_id: placeId,
    event: "arrives",
    mode: "once",
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    action: "Tell her the table is booked under Ada",
    note: "Tell me when she gets to the restaurant",
  },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
