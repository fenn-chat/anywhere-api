// GET /clubs/{club_id}: a Club: its card, who may open it, and its places in
// order. To its editors, the revision every edit names.
// Usage: node get_club.ts <club_id>
import { call, clubPath, type ClubContent } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node get_club.ts <club_id>");
const result = await call<ClubContent>("GET", clubPath(club));
console.log(JSON.stringify(result, null, 2));
