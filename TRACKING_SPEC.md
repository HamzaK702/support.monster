# Tracking spec: lead attribution for Support.Monster pages

**What this covers:** how `/whatsapp-business-api/pakistan` (and every page built from its template) reports leads to GA4 through Google Tag Manager, and how each lead keeps its source all the way into the CRM.

| Piece | File |
|---|---|
| Attribution and the `dataLayer.push` helper | [`lib/track.ts`](lib/track.ts) |
| Click, Calendly and FAQ listeners | [`components/Tracking.tsx`](components/Tracking.tsx) |
| Solution and integration picker | [`components/DeploymentPicker.tsx`](components/DeploymentPicker.tsx) |
| Callback form | [`components/CallbackForm.tsx`](components/CallbackForm.tsx) |
| Callback API (forwards the lead and its attribution to a webhook) | [`app/api/callback/route.ts`](app/api/callback/route.ts) |
| Consent Mode defaults and GTM loader | [`app/layout.tsx`](app/layout.tsx) |
| Tests: attribution rules and callback forwarding | [`scripts/`](scripts) (`npm test`) |

**How data flows**

```
page ──dataLayer.push──▶ GTM ──▶ GA4                (behaviour, funnels, key events)
  ├─ Book    ──UTMs on the Calendly link──▶ Calendly ──webhook──▶ CRM
  └─ Callback ──POST /api/callback (+ attribution)──▶ CALLBACK_WEBHOOK_URL ──▶ CRM
```

No personal data goes into the dataLayer. Name, phone and company are only sent to `/api/callback`.

---

## 1. GA4 and GTM event schema

### Lead events

| Event | Fires when | Event parameters | GA4 key event |
|---|---|---|---|
| `book_deployment_review` | Calendly posts `calendly.event_scheduled` to the page, from origin `https://calendly.com`. That's a confirmed booking, not a click. | `booking_tool: "calendly"`, `value: 1`, `currency: "USD"` | **Primary.** Count once per event. |
| `request_phone_callback` | `/api/callback` accepts the form (2xx) | `form_name: "phone_callback"`, `lead_delivery: "webhook" \| "demo"` | **Primary.** Count once per event. `demo` means no webhook is set, as on this prototype; filter it out of lead reports. |
| `start_live_ai_demo` | A click on any `data-cta="demo"` link, which opens WhatsApp with a prefilled message to the AI agent | `cta_location`, `demo_channel: "whatsapp"` | Secondary. Count once per session. It's intent; the page can't see whether the message was sent. |
| `whatsapp_or_social_chat_click` | A click on any `data-cta="chat"` link (the floating WhatsApp button) | `cta_location`, `chat_channel: "whatsapp"` (`"messenger"` and `"instagram"` are reserved for when those links are added) | Secondary. Count once per session. |

`value: 1` is a placeholder. Replace it with the expected pipeline value of a review once sales can give one, so GA4 and Google Ads can value leads.

### Micro-conversions

| Event | Fires when | Event parameters |
|---|---|---|
| `solution_selected` | The "What should the AI agent handle first?" select changes | (the value is in `selected_solution`) |
| `integration_selected` | The "Which CRM or helpdesk…" select changes | (the value is in `selected_integration`) |
| `cta_click` | Any other `data-cta` element is clicked, including every Book button | `cta_name`, `cta_location` |
| `booking_widget_open` | The Calendly popup has loaded after a Book click | `cta_location` |
| `booking_time_selected` | Calendly posts `calendly.date_and_time_selected` | none |
| `callback_form_start` | First focus in the callback form, once per page view | `form_name: "phone_callback"` |
| `faq_open` | An FAQ item is opened | `faq_question` (the question text, at most 70 characters) |

**Funnels these give you:**
- Booking: `cta_click` (`cta_name = book`) → `booking_widget_open` → `booking_time_selected` → `book_deployment_review`
- Callback: `callback_form_start` → `request_phone_callback`

### Context parameters on every event

`track()` adds these to every push, so any event can be cut by page, market, need and source.

| Parameter | Example | Values and source |
|---|---|---|
| `page_path` | `/whatsapp-business-api/pakistan` | `location.pathname` |
| `page_category` | `whatsapp_api_country` | `data-page-category` on `<main>`. Planned: `whatsapp_api_hub`, `whatsapp_api_pricing`, `compare`, `industry`, `integration` |
| `market` | `PK` | `data-market` on `<main>`, ISO country code |
| `selected_solution` | `whatsapp_ai_support` | `whatsapp_ai_support`, `whatsapp_calling_voice`, `order_and_status_updates`, `migrate_existing_number`, `not_selected` |
| `selected_integration` | `zendesk` | `salesforce`, `zendesk`, `zoho`, `hubspot`, `freshdesk`, `genesys`, `dynamics_365`, `shopify`, `own_database`, `none_yet`, `not_selected` |
| `first_source` / `first_medium` / `first_campaign` | `google` / `organic` / `(organic)` | First touch, kept 90 days (see the rules below) |
| `first_landing_page` | `/whatsapp-business-api/pakistan` | Path of the first page of the first visit |
| `last_source` / `last_medium` / `last_campaign` | `linkedin` / `social` / `pk_whatsapp_api` | Last non-direct touch in this session |
| `last_term` / `last_content` | `whatsapp business api pakistan` / `ops_leaders` | `utm_term` / `utm_content`, empty when absent |
| `gclid` | `Cj0KCQ…` | From the URL on a Google Ads click, empty otherwise |

`cta_location` takes these values: `header`, `mobile_menu`, `hero`, `pricing`, `get_started`, `closing`, `floating_button`.

`cta_name` takes `book`, `callback_link` or `pricing_link`.

### Attribution rules (`classifyTouch` in `lib/track.ts`)

The first rule that matches wins:

1. **UTM parameters:** source, medium and campaign come straight from `utm_*`.
2. **`gclid` without UTMs:** `google` / `cpc`.
3. **No referrer, or the same site:** `(direct)` / `(none)`.
4. **AI assistant referrer:** `chatgpt`, `perplexity`, `gemini`, `copilot` or `claude`, with medium `ai_referral`. This is checked before search engines, so `gemini.google.com` doesn't count as Google organic.
5. **Search engine referrer** (Google, Bing, DuckDuckGo, Yahoo, Yandex, Baidu, Ecosia): medium `organic`.
6. **Anything else:** the referring hostname, with medium `referral`.

**Where the touches are stored:**
- First touch lives in `localStorage` (`sm_first_touch`) and is replaced after 90 days.
- Last touch lives in `sessionStorage` (`sm_last_touch`). A direct reload or an internal click doesn't overwrite it.

**Limits:**
- Google doesn't pass the search query, so organic `last_term` is empty. Join GA4 landing pages with GSC queries by page instead.
- Tests in `scripts/track.test.mjs` cover rules 1–6.

---

## 2. Data-layer code on the primary conversion

The primary conversion is a **confirmed Calendly booking**. The listener lives in `components/Tracking.tsx`:

```ts
// Calendly reports progress with postMessage. Only a confirmed booking is the conversion.
const onMessage = (e: MessageEvent) => {
  if (e.origin !== "https://calendly.com" || typeof e.data?.event !== "string") return;
  if (e.data.event === "calendly.date_and_time_selected") track("booking_time_selected");
  if (e.data.event === "calendly.event_scheduled") {
    track("book_deployment_review", { booking_tool: "calendly", value: 1, currency: "USD" });
  }
};
window.addEventListener("message", onMessage);
```

`track()` in `lib/track.ts` does the push:

```ts
export function track(event: string, params: Record<string, unknown> = {}) {
  const sel = getSelection();
  const page = document.querySelector<HTMLElement>("[data-page-category]")?.dataset;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    page_path: location.pathname,
    page_category: page?.pageCategory ?? "unknown",
    market: page?.market ?? "unknown",
    selected_solution: sel.solution,
    selected_integration: sel.integration,
    ...attributionParams(), // first_* and last_* touch, gclid
    ...params,
  });
}
```

On a booking, this is the push that runs:

```js
window.dataLayer.push({
  event: "book_deployment_review",
  page_path: "/whatsapp-business-api/pakistan",
  page_category: "whatsapp_api_country",
  market: "PK",
  selected_solution: "whatsapp_ai_support",
  selected_integration: "zendesk",
  first_source: "linkedin",
  first_medium: "social",
  first_campaign: "pk_whatsapp_api",
  first_landing_page: "/whatsapp-business-api/pakistan",
  last_source: "linkedin",
  last_medium: "social",
  last_campaign: "pk_whatsapp_api",
  last_term: "",
  last_content: "ops_leaders",
  gclid: "",
  booking_tool: "calendly",
  value: 1,
  currency: "USD"
});
```

**How this was checked.**
- The context block above (everything except the last three fields) was captured from `window.dataLayer` on the production build.
- The visit came from `?utm_source=linkedin&utm_medium=social&utm_campaign=pk_whatsapp_api&utm_content=ops_leaders`, with Zendesk and "AI support on WhatsApp" picked.
- `cta_click`, `booking_widget_open`, `start_live_ai_demo`, `whatsapp_or_social_chat_click`, `faq_open`, `callback_form_start` and `request_phone_callback` all fired with this same block.
- `book_deployment_review` itself wasn't triggered end to end, because `calendly.com/maayr` is Support.Monster's live calendar. Test it against a test Calendly event type before launch.

### The source travels with the lead, not only to GA4

- **Calendly.**
  - When the Book button opens the popup, it appends the last touch to the scheduling URL as `utm_source`, `utm_medium`, `utm_campaign` and `utm_term`, with `utm_content` set to the page path.
  - Placeholders such as `(not set)` are dropped, because Calendly stores values exactly as sent.
  - Calendly saves these on the booking, so its `invitee.created` webhook hands them to the CRM.
  - Example captured from the popup: `…/maayr?utm_source=linkedin&utm_medium=social&utm_campaign=pk_whatsapp_api&utm_content=%2Fwhatsapp-business-api%2Fpakistan`.
- **Callback.** The form posts the lead together with `attribution` (the first and last touch fields above). The API trims each value and forwards it to `CALLBACK_WEBHOOK_URL`:

  ```json
  {
    "name": "…", "phone": "…", "company": "…",
    "solution": "whatsapp_ai_support", "integration": "zendesk",
    "page": "/whatsapp-business-api/pakistan",
    "attribution": { "first_source": "google", "first_medium": "organic", "first_landing_page": "/whatsapp-business-api/pakistan", "last_source": "google", "last_medium": "organic", "…": "…" },
    "received_at": "2026-12-12T16:00:00.000Z"
  }
  ```

  `scripts/callback.test.mjs` checks this with a stand-in webhook.

---

## 3. GTM and GA4 setup

**Live on the prototype (12 December 2026):**

| Item | Value |
|---|---|
| GTM container | `GTM-PH9723DV`, version 2 published |
| GA4 property | `G-VPWL7BCJ6K` (web stream for supportmonster.vercel.app) |
| Vercel | `NEXT_PUBLIC_GTM_ID=GTM-PH9723DV` for Production and Preview |

Checked on the live page: `gtm.js` loads; `page_view`, `faq_open`, `solution_selected` and `integration_selected` reach GA4 with their parameters and show in Realtime. The lead events (`book_deployment_review`, `request_phone_callback`) weren't fired, because that would book a real call or send a real callback request.

Both accounts are case-study accounts. For production, export the container into Support.Monster's GTM and point the Google tag at their own GA4 property.

**On the site:**
- Set `NEXT_PUBLIC_GTM_ID` in Vercel. GTM then loads after the page is interactive (`lazyOnload`).
- Events pushed before GTM arrives wait in `dataLayer` and are processed when it loads.
- The Consent Mode v2 default runs before anything else (`beforeInteractive`):
  - It's **denied** for the UK, EEA and Switzerland, and **granted** elsewhere.
  - A consent banner must send `gtag('consent', 'update', …)` for visitors in those regions. Until then GA4 receives cookieless pings only.

**In GTM:**

| Item | Setting |
|---|---|
| Variables | One Data Layer Variable (version 2) per parameter in section 1, plus `value` and `currency` |
| Trigger: `SM - lead and funnel events` | Custom Event, regex `^(book_deployment_review\|request_phone_callback\|start_live_ai_demo\|whatsapp_or_social_chat_click\|solution_selected\|integration_selected\|cta_click\|booking_widget_open\|booking_time_selected\|callback_form_start\|faq_open)$` |
| Tag: Google tag | GA4 measurement ID, on Initialization – All Pages |
| Tag: GA4 event | Event name `{{Event}}`, with every parameter from section 1 mapped to its variable. Fires on the trigger above. One tag covers all 11 events. |
| Optional: Google Ads conversion | `book_deployment_review` and `request_phone_callback` only, with `value` and `currency` |

**In GA4:**
- **Key events:** `book_deployment_review` and `request_phone_callback` as primary. `start_live_ai_demo` and `whatsapp_or_social_chat_click` as secondary, counted once per session. All four are registered by name (Admin → Events → Create event → Create with code), so they count from the first hit.
- **Custom dimensions:** register 21 event-scoped ones:
  - context: `page_category`, `market`, `selected_solution`, `selected_integration`
  - first touch: `first_source`, `first_medium`, `first_campaign`, `first_landing_page`
  - last touch: `last_source`, `last_medium`, `last_campaign`, `last_term`, `last_content`
  - event-specific: `cta_location`, `cta_name`, `demo_channel`, `chat_channel`, `booking_tool`, `form_name`, `lead_delivery`, `faq_question`

  GA4 already has page path, and `gclid` doesn't need a dimension.
- **Limits:** the most parameters any event sends is 18, against GA4's limit of 25 per event.
- **Property settings:**
  - Link Search Console (landing page and query reports) and Google Ads.
  - Filter out internal traffic.
  - Set data retention to 14 months.
- **Before going live:** GTM Preview and GA4 DebugView show each of the 11 events, with `page_category`, `market` and the first and last touch fields filled.

---

## 4. Diagnostics: 2,500+ impressions in month 2, zero booked reviews

Run these in order. Each check rules out a whole layer before you spend time on the next.

### Check 1: Is it a measurement failure? (GA4, GTM, Calendly)

Count bookings in **Calendly itself** for the period, grouped by `utm_source`, and compare that with GA4's `book_deployment_review` count.

- **Calendly has bookings but GA4 shows none:** tracking is broken. Book a test review in GTM Preview, and check:
  - Is `NEXT_PUBLIC_GTM_ID` still set in Vercel?
  - Is the container published?
  - Is `book_deployment_review` marked as a key event?
  - Is the postMessage origin still `https://calendly.com`?
  - Is consent denied for EEA visitors?
  - Are ad blockers stripping GTM? Compare Calendly's count with GA4's.
- **Both show zero:** the zero is real. Go to check 2.
- **While you're here:** check `request_phone_callback`, `start_live_ai_demo` and `whatsapp_or_social_chat_click`. Buyers in Pakistan may be choosing WhatsApp or a callback over a calendar. Then "zero bookings" isn't "zero leads", and the primary CTA for that market should change.

### Check 2: Are the impressions buyers, and do they click? (GSC)

GSC Performance, filtered to the commercial pages, comparing month 2 with month 1:

- **Position.** 2,500 impressions at an average position of 30 or worse is a ranking problem, not a conversion problem. Look at clicks: if they're near zero, the fix is content and links, not CRO.
- **Query intent.**
  - Split brand from non-brand with a regex.
  - Then check whether the impressions come from the queries the page was built for ("whatsapp business api pakistan", "…pricing", "…provider"), or from wrong-buyer queries ("whatsapp api free", "whatsapp customer support").
  - Then look at country and device. For example, impressions from India or the US for a Pakistan page.
- **CTR at good positions.** At positions 3–10 with CTR under about 2%, the title and meta description don't match the query, or an AI Overview is taking the click. Rewrite the title around the buyer's question: cost in PKR, a managed provider, Urdu voice.
- **Indexing.**
  - Use URL Inspection and the Pages report on the commercial URLs.
  - Are they indexed? Does Google's chosen canonical match the declared one?
  - Look for "Crawled – currently not indexed".
- **Clicks vs sessions.** Compare GSC clicks with GA4 organic sessions on the same landing pages. A big gap points back to consent or tag loss.

### Check 3: Do visitors reach the booking path, and where do they drop? (GA4 and on-page CRO)

Build a GA4 funnel exploration for organic sessions landing on commercial pages, split by device:

```
session_start → cta_click (cta_name = book) → booking_widget_open → booking_time_selected → book_deployment_review
```

| Where it drops | Likely cause | First fix |
|---|---|---|
| Few `cta_click`s | The offer is too heavy for a first visit, the CTA is below the fold on mobile, or the hero doesn't match the query. For example, a pricing searcher lands on an AI pitch before seeing costs. | Put the PKR cost answer above the fold for pricing traffic. Make the callback or the live AI agent the first ask for cold visitors. Check where CTAs sit with GA4 scroll depth or Microsoft Clarity recordings. |
| Clicks, but no `booking_widget_open` | Calendly fails to load (blockers, network, mobile popup) | Confirm the fallback that opens Calendly in a new tab works. Count `cta_click` without a following `booking_widget_open` by browser. |
| Opens, but no `booking_time_selected` | No slots that suit Pakistan time, or nothing free for weeks | Add slots in Pakistan business hours and keep 3+ open in the next 5 working days. |
| Time picked, but no booking | Calendly's form asks too much | Cut it to name, work email and company. The picker already captures solution and integration. |

`cta_location` shows which placement (`hero`, `get_started`, `closing`, `header`) earns the clicks. `selected_solution` and `selected_integration` show what drop-offs were looking for.

---

## Not done yet

- **GA4 links and filters.** Search Console and Google Ads aren't linked, and there's no internal-traffic filter. All three need Support.Monster's own accounts and office IPs. Data retention is set to 14 months.
- **No consent banner.** UK, EEA and Swiss visitors stay on cookieless pings until one sends `gtag('consent', 'update', …)`.
- **`book_deployment_review` hasn't been tested end to end.** That needs a test Calendly event type (see section 2).
- **`value: 1` is a placeholder** for the value of a lead.
- **The live AI demo isn't attributed past the click.**
  - Add a short reference to the prefilled WhatsApp message, for example `ref PK-HERO`, so the Support.Monster inbox can tie a started demo back to its page and source.
  - Pass the GA4 `client_id` with callback and Calendly leads, so qualified and closed stages can be sent back to GA4 through the Measurement Protocol.
