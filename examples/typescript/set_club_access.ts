// PUT /clubs/{club_id}/access: changes who opens a Club: only_me, link, or
// selected with people. It always asks the person, and says who loses it.
// Usage: node set_club_access.ts <club_id> [audience]
import { call, callAfterYes, clubPath, type ClubContent, type ClubWriteResult } from "./anywhere.ts";

const [club, audience = "link"] = process.argv.slice(2);
if (!club) throw new Error("usage: node set_club_access.ts <club_id> [audience]");
const { revision } = (await call<ClubContent>("GET", clubPath(club))).club;
const result = await callAfterYes<ClubWriteResult>("PUT", clubPath(club, "access"), {
  body: { revision, audience },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
