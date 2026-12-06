// POST /recommendations: recommends places from what you know of the person, each with why and where it
// came from. Anywhere keeps only the ones it finds on Apple Maps, near the person, new to them and
// relevant; `rejected` says why each other one was not, to send it again better grounded.
import { call, type RecommendationResult } from "./anywhere.ts";

const result = await call<RecommendationResult>("POST", "/recommendations", {
  body: {
    recommendations: [{
      kind: "place",
      name: "Musée d'Orsay",
      city: "Paris",
      category: "museum",
      reason: "You keep telling me how much you love the Impressionists, Monet above all",
      evidence: { topic: "Monet and Impressionism", last_discussed: "this_month", mentioned_by_name: true },
      confidence: 0.9,
    }],
  },
  headers: { "Idempotency-Key": crypto.randomUUID() },
});
for (const kept of result.accepted) console.log(`kept: ${kept.name} (${kept.score})`);
for (const turnedDown of result.rejected) console.log(`turned down #${turnedDown.index}: ${turnedDown.code}: ${turnedDown.message}`);
