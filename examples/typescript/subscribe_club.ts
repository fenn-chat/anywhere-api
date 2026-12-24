// PUT /clubs/{club_id}/subscription: adds a Club to the person's own, its
// places on their map. It always asks them, and never turns notifications on.
// Usage: node subscribe_club.ts <club_id>
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node subscribe_club.ts <club_id>");
const result = await callAfterYes<ClubWriteResult>("PUT", clubPath(club, "subscription"), {
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
