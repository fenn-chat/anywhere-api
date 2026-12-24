// DELETE /watches/{watch_id}: stop a watch. The events it fired stay in list_events.
import { call, type WatchRemoval } from "./anywhere.ts";

const id = process.argv[2];
if (!id) throw new Error("usage: node delete_watch.ts <watch_id>");

const result = await call<WatchRemoval>("DELETE", `/watches/${encodeURIComponent(id)}`);
console.log(JSON.stringify(result, null, 2));
