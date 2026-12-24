// POST /clubs/{club_id}/appeal: sends a person at Anywhere the one appeal a
// suspended Club has. It always asks the person.
// Usage: node appeal_club_suspension.ts <club_id> [text]
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, text = "It is my own list. I say so in its description now."] = process.argv.slice(2);
if (!club) throw new Error("usage: node appeal_club_suspension.ts <club_id> [text]");
const result = await callAfterYes<ClubWriteResult>("POST", clubPath(club, "appeal"), {
  body: { text },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
