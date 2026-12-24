// GET /clubs: the person's own Clubs, in their order. With words, theirs that
// match, then public ones: say who made one before you offer to subscribe the
// person.
// Usage: node list_clubs.ts [query]
import { call, type ClubList } from "./anywhere.ts";

const [query] = process.argv.slice(2);
const result = await call<ClubList>("GET", "/clubs", { query: query ? { query } : {} });
console.log(JSON.stringify(result, null, 2));
