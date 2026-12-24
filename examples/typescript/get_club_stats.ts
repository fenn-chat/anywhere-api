// GET /clubs/{club_id}/stats: how often a Club's places were opened, its
// subscribers and its past seven days. For its editors alone.
// Usage: node get_club_stats.ts <club_id>
import { call, clubPath, type ClubStats } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node get_club_stats.ts <club_id>");
const result = await call<ClubStats>("GET", clubPath(club, "stats"));
console.log(JSON.stringify(result, null, 2));
