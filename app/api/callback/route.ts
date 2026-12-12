// Receives callback requests. Forwards them to CALLBACK_WEBHOOK_URL (CRM, Zapier, Slack…) when set;
// without it, the request is validated and acknowledged as a demo so nothing is silently lost.

const PHONE = /^\+?[0-9 ()-]{8,20}$/;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "Invalid request." }, { status: 400 });

  // Honeypot: pretend success so bots learn nothing.
  if (clean(body.website, 200)) return Response.json({ ok: true, delivered: false });

  const lead = {
    name: clean(body.name, 80),
    phone: clean(body.phone, 20),
    company: clean(body.company, 120),
    solution: clean(body.solution, 60),
    integration: clean(body.integration, 60),
    page: clean(body.page, 200),
    // First/last touch from lib/track.ts (source, medium, campaign, landing page, term, gclid).
    attribution: Object.fromEntries(
      Object.entries(body.attribution && typeof body.attribution === "object" ? body.attribution : {})
        .slice(0, 12)
        .map(([k, v]) => [clean(k, 40), clean(v, 200)]),
    ),
    received_at: new Date().toISOString(),
  };
  if (lead.name.length < 2) return Response.json({ error: "Please enter your name." }, { status: 422 });
  if (!PHONE.test(lead.phone)) return Response.json({ error: "Please enter a valid phone number, for example +92 300 1234567." }, { status: 422 });
  if (!lead.company) return Response.json({ error: "Please enter your company name." }, { status: 422 });

  const hook = process.env.CALLBACK_WEBHOOK_URL;
  if (!hook) return Response.json({ ok: true, delivered: false });

  const res = await fetch(hook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);
  if (!res?.ok) return Response.json({ error: "We couldn't send your request. Please try again, or book a review instead." }, { status: 502 });
  return Response.json({ ok: true, delivered: true });
}
