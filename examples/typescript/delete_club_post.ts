// DELETE /clubs/{club_id}/posts/{post_id}: deletes a post with its reactions,
// for everyone and for good. It always asks the person.
// Usage: node delete_club_post.ts <club_id> <post_id>
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, postId] = process.argv.slice(2);
if (!club || !postId) throw new Error("usage: node delete_club_post.ts <club_id> <post_id>");
const result = await callAfterYes<ClubWriteResult>("DELETE", clubPath(club, "posts", postId));
console.log(JSON.stringify(result, null, 2));
