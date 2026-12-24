// POST /clubs/{club_id}/places: adds, changes, removes and orders a Club's
// places in one transaction. A place with an id is changed, one without is
// added, here a kiosk.
// Usage: node edit_club_places.ts <club_id>
import { call, clubPath, type ClubContent, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node edit_club_places.ts <club_id>");
const { revision } = (await call<ClubContent>("GET", clubPath(club))).club;
const result = await call<ClubWriteResult>("POST", clubPath(club, "places"), {
  body: { revision, places: [{"name": "Kiosk by the lock", "subtitle": "Lemonade", "lat": 48.876, "lng": 2.364}] },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
