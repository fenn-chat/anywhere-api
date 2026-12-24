// PATCH /clubs/{club_id}/subscription: shows a subscribed Club's places on
// the person's map, first in Your Clubs.
// Usage: node update_club_preferences.ts <club_id>
import { call, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node update_club_preferences.ts <club_id>");
const result = await call<ClubWriteResult>("PATCH", clubPath(club, "subscription"), {
  body: { on_map: true, position: 1 },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
