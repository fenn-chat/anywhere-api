// DELETE /clubs/{club_id}/contributors/{person_id}: takes the right to edit a
// Club from somebody, or an invitation back. It always asks the person.
// Usage: node remove_contributor.ts <club_id> <person_id>
import { callAfterYes, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, personId] = process.argv.slice(2);
if (!club || !personId) throw new Error("usage: node remove_contributor.ts <club_id> <person_id>");
const result = await callAfterYes<ClubWriteResult>("DELETE", clubPath(club, "contributors", personId));
console.log(JSON.stringify(result, null, 2));
