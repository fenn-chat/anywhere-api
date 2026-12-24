// DELETE /clubs/{club_id}: deletes a Club, its places and its chat, for
// everyone and for good. It always asks the person.
// Usage: node delete_club.ts <club_id>
import { callAfterYes, clubPath, type ClubRemoval } from "./anywhere.ts";

const [club] = process.argv.slice(2);
if (!club) throw new Error("usage: node delete_club.ts <club_id>");
const result = await callAfterYes<ClubRemoval>("DELETE", clubPath(club));
console.log(JSON.stringify(result, null, 2));
