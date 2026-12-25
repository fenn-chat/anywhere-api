// POST /feedback sends an approved bug report or feature request to Anywhere.
// Reuse ANYWHERE_IDEMPOTENCY_KEY when retrying the same report.
import { call, type FeedbackReceipt } from "./anywhere.ts";

const [message] = process.argv.slice(2);
if (process.argv.length !== 3 || !message?.trim()) throw new Error('usage: node submit_feedback.ts "message"');
const result = await call<FeedbackReceipt>("POST", "/feedback", {
  body: { message },
  headers: { "Idempotency-Key": process.env.ANYWHERE_IDEMPOTENCY_KEY || crypto.randomUUID() },
});
console.log(`${result.outcome} ${result.report_id}`);
