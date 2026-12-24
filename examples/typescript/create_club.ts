// POST /clubs: makes a private Club, whole in one call: a café, the towpath
// to it as a line, and a lawn as an area. Only the person opens it until they
// decide otherwise.
import { call, type ClubWriteResult } from "./anywhere.ts";

const result = await call<ClubWriteResult>("POST", "/clubs", {
  body: {
    "name": "Canal Sunday",
    "description": "Coffee, a slow walk and a picnic by the canal.",
    "category": "outdoors",
    "color": "teal",
    "icon": {"miniature": "river"},
    "places": [
      {
        "name": "Canal café",
        "subtitle": "Start with a flat white",
        "lat": 48.8708,
        "lng": 2.3657,
        "artwork": {"miniature": "coffee"},
        "widgets": [{"text": {"body": "Ask for a table on the terrace."}}]
      },
      {
        "name": "Towpath",
        "line": [
          {"lat": 48.8708, "lng": 2.3657},
          {"lat": 48.874, "lng": 2.363},
          {"lat": 48.879, "lng": 2.365}
        ]
      },
      {
        "name": "Picnic lawn",
        "area": [
          {"lat": 48.879, "lng": 2.365},
          {"lat": 48.88, "lng": 2.365},
          {"lat": 48.88, "lng": 2.367},
          {"lat": 48.879, "lng": 2.367}
        ]
      }
    ]
  },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
console.log(JSON.stringify(result, null, 2));
