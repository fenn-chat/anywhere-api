// DELETE /clubs/{club_id}/subscription: takes a Club from the person's own
// and from their map. Places they kept stay.
// Usage: node unsubscribe_club.ts <club_id>
import { call, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node unsubscribe_club.ts <club_id>");
const result = await call<ClubWriteResult>("DELETE", clubPath(club, "subscription"));
console.log(JSON.stringify(result, null, 2));
