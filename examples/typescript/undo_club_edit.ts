// POST /clubs/{club_id}/undo: takes back one edit, by the edit_id it
// answered, up to 30 days later. What changed elsewhere since stays.
// Usage: node undo_club_edit.ts <club_id> <edit_id>
import { call, clubPath, type ClubWriteResult } from "./anywhere.ts";

const [club, editId] = process.argv.slice(2);
if (!club || !editId) throw new Error("usage: node undo_club_edit.ts <club_id> <edit_id>");
const result = await call<ClubWriteResult>("POST", clubPath(club, "undo"), {
  body: { edit_id: editId },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
