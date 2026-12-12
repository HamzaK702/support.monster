import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { POST } from "../app/api/callback/route.ts";

const post = (body) => POST(new Request("http://x/api/callback", { method: "POST", body: JSON.stringify(body) }));
const lead = { name: "Test Lead", phone: "+92 300 1234567", company: "Acme", solution: "whatsapp_ai_support", integration: "zendesk", page: "/whatsapp-business-api/pakistan" };

test("forwards the lead with its attribution to the webhook", async () => {
  let received;
  const server = createServer((req, res) => {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      received = JSON.parse(raw);
      res.end("ok");
    });
  }).listen(0);
  process.env.CALLBACK_WEBHOOK_URL = `http://127.0.0.1:${server.address().port}`;
  try {
    const res = await post({ ...lead, attribution: { first_source: "google", first_medium: "organic", last_term: "x".repeat(500) } });
    assert.deepEqual(await res.json(), { ok: true, delivered: true });
    assert.equal(received.attribution.first_source, "google");
    assert.equal(received.attribution.first_medium, "organic");
    assert.equal(received.attribution.last_term.length, 200);
    assert.equal(received.integration, "zendesk");
  } finally {
    delete process.env.CALLBACK_WEBHOOK_URL;
    server.close();
  }
});

test("without a webhook the lead is acknowledged as a demo", async () => {
  const res = await post({ ...lead, attribution: "not an object" });
  assert.deepEqual(await res.json(), { ok: true, delivered: false });
});

test("rejects a bad phone number", async () => {
  const res = await post({ ...lead, phone: "abc" });
  assert.equal(res.status, 422);
});
