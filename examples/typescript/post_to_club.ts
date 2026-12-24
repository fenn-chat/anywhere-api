// POST /clubs/{club_id}/posts: posts in a Club's chat, under the person's own
// name. It always asks them, with the exact words.
// Usage: node post_to_club.ts <club_id> [text]
import { callAfterYes, clubPath, type ClubPosted } from "./anywhere.ts";

const [club, text = "Coffee is on me this Sunday."] = process.argv.slice(2);
if (!club) throw new Error("usage: node post_to_club.ts <club_id> [text]");
const result = await callAfterYes<ClubPosted>("POST", clubPath(club, "posts"), {
  body: { text },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
