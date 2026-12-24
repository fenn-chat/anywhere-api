// DELETE /clubs/{club_id}/live: takes the person's live location off their
// Club now. What they share with friends stays the same.
// Usage: node stop_club_live.ts <club_id>
import { call, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node stop_club_live.ts <club_id>");
const result = await call<ClubWriteResult>("DELETE", clubPath(club, "live"));
console.log(JSON.stringify(result, null, 2));
