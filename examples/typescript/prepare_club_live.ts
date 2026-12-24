// POST /clubs/{club_id}/live: gets the person's live location in their Club
// ready, for 15, 60 or 120 minutes, and starts nothing: they open the
// answer's live.url and tap.
// Usage: node prepare_club_live.ts <club_id> [minutes]
import { call, clubPath, type ClubLiveReady } from "./anywhere.ts";

const [club, minutes = "60"] = process.argv.slice(2);
if (!club) throw new Error("usage: node prepare_club_live.ts <club_id> [minutes]");
const result = await call<ClubLiveReady>("POST", clubPath(club, "live"), {
  body: { minutes: Number(minutes) },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
