// POST /clubs/{club_id}/publish: makes a Club public: listed in Discover,
// open to anyone. It always asks the person.
// Usage: node publish_club.ts <club_id>
import { call, callAfterYes, clubPath, type ClubContent, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node publish_club.ts <club_id>");
const { revision } = (await call<ClubContent>("GET", clubPath(club))).club;
const result = await callAfterYes<ClubWriteResult>("POST", clubPath(club, "publish"), {
  body: { revision },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
