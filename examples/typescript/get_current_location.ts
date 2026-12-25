// GET /location returns your last known fix. With --fresh, a fix at least
// a minute old means waiting up to 20 seconds for your phone. Check coordinate.at.
import { AnywhereError, call, placeName, type Location, type Query } from "./anywhere.ts";

const args = process.argv.slice(2);
if (args.length && (args.length !== 1 || args[0] !== "--fresh")) throw new Error("usage: node get_current_location.ts [--fresh]");
const query: Query = args.length ? { fresh: true } : {};
let location: Location | null = null;
try {
  location = await call<Location>("GET", "/location", { query });
} catch (error) {
  if (!(error instanceof AnywhereError && error.code === "location_not_shared")) throw error;
  console.log("The person's phone has not shared a location yet.");
}
if (location?.state === "at_place") {
  console.log(`At ${placeName(location.place)} since ${location.since}`);
} else if (location?.state === "moving" && location.trip) {
  console.log(`${location.trip.mode ?? "Moving"} toward ${placeName(location.trip.destination)}, arriving around ${location.trip.eta ?? "an unknown time"}`);
} else if (location) {
  console.log(`Near ${placeName(location.area)}`);
}
if (location?.coordinate) {
  const fix = location.coordinate;
  console.log(`Last fix ${fix.lat.toFixed(5)},${fix.lng.toFixed(5)} within ${fix.accuracy_m.toFixed(0)} m at ${fix.at}`);
}
