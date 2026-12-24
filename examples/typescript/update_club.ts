// PATCH /clubs/{club_id}: changes a Club's card, only in the fields sent. The
// answer's edit_id takes it back with undo_club_edit.
// Usage: node update_club.ts <club_id>
import { call, clubPath, type ClubContent, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node update_club.ts <club_id>");
const { revision } = (await call<ClubContent>("GET", clubPath(club))).club;
const result = await call<ClubWriteResult>("PATCH", clubPath(club), {
  body: { revision, description: "Coffee, a slow walk and a picnic by the canal. Every Sunday from 10." },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
