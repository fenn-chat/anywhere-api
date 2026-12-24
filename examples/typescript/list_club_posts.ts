// GET /clubs/{club_id}/posts: the posts of a Club's chat, newest first. For
// older ones, pass the last one's id as before while has_more is true.
// Usage: node list_club_posts.ts <club_id>
import { call, clubPath, type ClubPostPage } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node list_club_posts.ts <club_id>");
const result = await call<ClubPostPage>("GET", clubPath(club, "posts"), { query: { limit: 20 } });
console.log(JSON.stringify(result, null, 2));
