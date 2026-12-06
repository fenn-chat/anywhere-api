// POST /conversations/{conversation_id}/messages: sends a text in one of the
// person's chats, as them: its members read it under the person's name and
// are notified. Send only what the person asked for. A retry with the same
// Idempotency-Key answers the first message again, sent once.
// Usage: node send_message.ts <conversation_id> [text]
import { call, type MessageWriteResult } from "./anywhere.ts";

const [id, text = "On my way, there in ten minutes"] = process.argv.slice(2);
if (!id) throw new Error("usage: node send_message.ts <conversation_id> [text]");
const result = await call<MessageWriteResult>("POST", `/conversations/${encodeURIComponent(id)}/messages`, {
  body: { text },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY ?? crypto.randomUUID() },
});
const { message } = result;
console.log(`${result.outcome} at ${message.sent_at}: ${message.content.text ?? message.content.type}`);
