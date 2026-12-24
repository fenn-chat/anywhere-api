// GET /watches: who and what is watched for this person, by any of their agents.
import { call, type WatchPage } from "./anywhere.ts";

const { watches } = await call<WatchPage>("GET", "/watches");
console.log(JSON.stringify(watches, null, 2));
