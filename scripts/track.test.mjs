// Run with: npm test  (Node 22.18+ strips the TypeScript types itself)
import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyTouch } from "../lib/track.ts";

const PAGE = "https://example.com/whatsapp-business-api/pakistan";

test("UTMs win over the referrer", () => {
  const t = classifyTouch(`${PAGE}?utm_source=linkedin&utm_medium=paid_social&utm_campaign=pk_q1`, "https://www.google.com/");
  assert.deepEqual([t.source, t.medium, t.campaign], ["linkedin", "paid_social", "pk_q1"]);
});

test("Google search referrer is organic", () => {
  const t = classifyTouch(PAGE, "https://www.google.com.pk/");
  assert.deepEqual([t.source, t.medium], ["google", "organic"]);
});

test("Gemini is an AI referral, not Google organic", () => {
  const t = classifyTouch(PAGE, "https://gemini.google.com/");
  assert.deepEqual([t.source, t.medium], ["gemini", "ai_referral"]);
});

test("gclid without UTMs is Google paid", () => {
  const t = classifyTouch(`${PAGE}?gclid=abc`, "");
  assert.deepEqual([t.source, t.medium, t.gclid], ["google", "cpc", "abc"]);
});

test("no referrer is direct; other sites are referral", () => {
  assert.equal(classifyTouch(PAGE, "").medium, "(none)");
  assert.equal(classifyTouch(PAGE, "https://example.com/other").medium, "(none)");
  const r = classifyTouch(PAGE, "https://www.reddit.com/r/pakistan");
  assert.deepEqual([r.source, r.medium], ["www.reddit.com", "referral"]);
});
