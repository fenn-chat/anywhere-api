// GET /events: what this connection's watches fired, oldest first. Keep the
// cursor printed last and pass it next time to read only what is new.
// Usage: node list_events.ts [after]
import { call, type Query, type WatchEvent, type WatchEventPage } from "./anywhere.ts";

const query: Query = process.argv[2] ? { after: process.argv[2] } : {};
const events: WatchEvent[] = [];
let page: WatchEventPage;
do {
  page = await call<WatchEventPage>("GET", "/events", { query });
  events.push(...page.events);
  if (page.cursor) query.after = page.cursor;
} while (page.has_more);
console.log(JSON.stringify({ events, cursor: page.cursor }, null, 2));
