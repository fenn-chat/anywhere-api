// PUT /clubs/{club_id}/places/{place_id}/time: puts a wait on a place, true
// as of now unless true_at says when. Anywhere takes one every 5 minutes for
// each place.
// Usage: node set_club_time.ts <club_id> <place_id> [minutes]
import { call, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, placeId, minutes = "15"] = process.argv.slice(2);
if (!club || !placeId) throw new Error("usage: node set_club_time.ts <club_id> <place_id> [minutes]");
const result = await call<ClubWriteResult>("PUT", clubPath(club, "places", placeId, "time"), {
  body: { label: "Wait for a table", wait_minutes: Number(minutes) },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
