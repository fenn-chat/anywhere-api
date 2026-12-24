// POST /clubs/{club_id}/contributors: asks a friend (list_friends) to help
// with a Club: once they accept, they edit its places and post. It always
// asks the person.
// Usage: node invite_contributor.ts <club_id> <person_id>
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, personId] = process.argv.slice(2);
if (!club || !personId) throw new Error("usage: node invite_contributor.ts <club_id> <person_id>");
const result = await callAfterYes<ClubWriteResult>("POST", clubPath(club, "contributors"), {
  body: { person_id: personId },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
