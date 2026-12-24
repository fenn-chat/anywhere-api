// POST /clubs/{club_id}/reviews/{thing_id}: sends a person at Anywhere the
// one answer an editor may give about something under review, by its id in
// get_club's under_review. It always asks the person.
// Usage: node reply_to_club_review.ts <club_id> <thing_id> [text]
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, thingId, text = "It is a restaurant, open to everyone."] = process.argv.slice(2);
if (!club || !thingId) throw new Error("usage: node reply_to_club_review.ts <club_id> <thing_id> [text]");
const result = await callAfterYes<ClubWriteResult>("POST", clubPath(club, "reviews", thingId), {
  body: { text },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
