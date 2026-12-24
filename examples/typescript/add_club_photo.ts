// POST /clubs/{club_id}/photos: brings a photo to a Club, from a public https
// address or from a file of up to 5 MB. Then use its id: in edit_club_places,
// update_club or post_to_club.
// Usage: node add_club_photo.ts <club_id> <https address or file>
import { readFile } from "node:fs/promises";
import { call, clubPath, type ClubPhotoResult } from "./anywhere.ts";

const [club, photo] = process.argv.slice(2);
if (!club || !photo) throw new Error("usage: node add_club_photo.ts <club_id> <https address or file>");
const isAddress = photo.startsWith("https://");
let result = await call<ClubPhotoResult>("POST", clubPath(club, "photos"), {
  body: isAddress ? { url: photo } : {},
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
if (result.upload) {
  // The address takes the file as it is, without your token: it is good for 15 minutes.
  const response = await fetch(result.upload.url, { method: "PUT", body: await readFile(photo) });
  if (!response.ok) throw new Error(await response.text());
  result = (await response.json()) as ClubPhotoResult;
}
console.log(JSON.stringify(result.photo, null, 2));
