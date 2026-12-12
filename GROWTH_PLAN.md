# Support.Monster: 90-day organic and programmatic SEO plan

**Goal:** turn organic search into weekly booked deployment reviews, callbacks and live AI demos from support leaders, ops leaders and CTOs.

**Sources used**
- The Google Search Console export: 26 Oct – 22 Nov 2026, web search, 28 days.
- A crawl of all 18 URLs in `support.monster/sitemap.xml` on 12 Dec 2026.
- Google Keyword Planner: Dec 2025 – Nov 2026, in Pakistan, UAE, Saudi Arabia, UK and US.
- Google results pages for each market.

Full keyword tables are kept outside this repo; the numbers used here are quoted inline.

---

## 1. Diagnosis

### What the GSC export shows

| Signal | Number | What it means |
|---|---|---|
| Total traffic | 28 clicks, 120 impressions | The site is new and very small. The first 14 days had 1 click and 27 impressions; the last 14 had 27 clicks and 93 impressions. |
| Clicks to the homepage | 25 of 28 (89%) | Every other page got 0 or 1 click. |
| Brand query "support monster" | 10 clicks from 11 impressions, position 1 | Most measurable traffic is people who already know the name. |
| Brand variant "monster whatsapp" | 10 impressions, position 6.9, 0 clicks | Google doesn't connect "Monster" + "WhatsApp" to the company. That points to a weak entity, which Organization schema helps fix. |
| Queries hidden by GSC | 91 of 120 impressions (76%) | Too thin to rank queries from GSC alone, so the roadmap leans on Keyword Planner and the crawl. |
| Non-brand rankings | `/vs-respond-io` at 17, `/vs-interakt` at 22, `/vs-wati` at 31.4; "wati pricing" at 55, "respond io pricing" at 82 | The compare pages are the only non-brand foothold. They sit on pages 2–6. |
| Pakistan | 57 of 120 impressions (48%), 22 of 28 clicks (79%) | The audience that already finds the site is in Pakistan. The UK and UAE came next, with 2 clicks each. |
| Legal pages | `/privacy` 23 impressions, `/terms` 14 | `/privacy` has more impressions than any commercial page except the homepage. These are brand sitelinks, not demand. |
| Off-target query | "how to delete bykea account" (3 impressions) | Bykea consumers landing on `/data-deletion`. These aren't leads. |
| Mobile | 66 of 120 impressions (55%), 16.7% CTR vs 32.1% on desktop | Most searches happen on phones, so mobile speed and layout matter. |
| Rich results | None | There's no search appearance data at all. |

### What the crawl shows

1. **Nothing targets the category the company sells into.** No page is about the WhatsApp Business API or any country, even though Support.Monster is a Meta Business Partner.
   - That cluster is the biggest commercial demand found: about 7,200 searches a month across the five markets.
   - The homepage title is "AI Support for Inbound Customers", and its H1 is "Cutting-edge AI, run on your support by our engineers". Neither says "WhatsApp".
2. **There is no Organization entity.** The homepage carries only FAQPage schema, and the Organization graph appears on one page only (`/whatsapp-marketing`, inside its Service markup). That fits "monster whatsapp" at position 6.9 with no clicks.
3. **8 of 15 commercial pages have no canonical tag:** `/`, `/whatsapp-chatbot`, `/pricing`, `/plans`, `/whatsapp-calling`, `/financial-services`, `/healthcare` and `/retail`. Trailing-slash URLs such as `/pricing/` and `/vs-wati/` return 404 instead of redirecting.
4. **Thin pages, or pages off-message.**
   - `/whatsapp-chatbot` has about 320 words of text, including navigation, with no schema and no impressions. Its H1, "Build intelligent WhatsApp chatbots in minutes", pitches a do-it-yourself builder, which contradicts the managed engineering model.
   - `/plans` (about 340 words) overlaps `/pricing`.
5. **The compare pages are the best built.** Each has about 1,850 words, a canonical, and BreadcrumbList and FAQPage schema, and they already get non-brand impressions. They need upgrading, not rebuilding. In the same Lighthouse setup, `/vs-wati` scored 88 for mobile performance.
6. **Industry pages have H1s that don't match any search.** Examples: "Grow your customer base in every conversation" and "Grow retail sales in every conversation". They show up at around positions 5–7, mostly as brand sitelinks.

### Why I built `/whatsapp-business-api/pakistan`

- **Demand the site can win.**
  - People in Pakistan search about 400 times a month for a vendor ("whatsapp business api provider" 110, "whatsapp api pakistan" 90, "whatsapp business api pakistan" 70, "whatsapp official api" 70) and about 1,600 times for costs ("whatsapp api pricing" 720, "whatsapp business api pricing" 480).
  - Google localises these results. The top 10 for the Pakistan terms is Meta's rate card plus small local agencies (intellicon, wetarseel, oncloudapi and others). It isn't Twilio or WATI.
- **It matches who already arrives.** 79% of clicks came from Pakistan.
- **It's where the differences show most.**
  - Bykea's track record.
  - Urdu and Roman Urdu voice notes.
  - Human handoff.
  - Meta's charges with no markup.
- **It sells AI support while ranking on API terms.** Support searches in Pakistan are either consumers trying to reach WhatsApp ("whatsapp customer support" 320, "whatsapp call center" 140) or category terms held by global vendors ("ai customer service", "ai voice agent"). So the page ranks on the words buyers type and sells the managed AI agent.
- **It's the first page of a reusable template.** The page is built from a typed data record: Meta rates, languages, currency. The same template produces the UAE and Saudi pages, where Keyword Planner bids are 10–30× Pakistan's. Section 3 describes that engine.

### Deprioritised on purpose

| Query or page | Why not now |
|---|---|
| Brand queries ("support monster") | Already position 1 with a 91% CTR. Fix the "monster whatsapp" variant with schema instead of a page. |
| Head terms: "whatsapp business api" (6,490/month), "whatsapp chatbot" (1,520), "whatsapp api" | Meta, Twilio, AiSensy and WATI own them. The chatbot results also mix in consumer "Meta AI" and do-it-yourself bot searches. |
| Support category terms: "ai customer service", "ai voice agent", "call center software" | Funded global vendors (Fin, Retell, Vapi, NICE, Zendesk) own them. They won't move in 90 days. |
| Consumer look-alikes: "whatsapp customer support", "whatsapp call center" | People trying to contact WhatsApp. The results are whatsapp.com/contact. |
| "managed ai customer support", "urdu voice bot", "ai call center pakistan" | No measurable volume. Use them as proof points in copy, not as targets. |
| `/pricing` as a build target | It only ranks for brand searches. People comparing costs are better served by the country pages and a rates page. It does still get a canonical, and `/plans` gets merged into it. |
| `/privacy`, `/terms`, `/data-deletion` | Their impressions are brand sitelinks and Bykea consumers. |
| `/vs-interakt` | Interakt is India-focused, and India brought 8 impressions at position 15.5. It comes after WATI and Respond.io. |
| Integration pages before country pages | High bids, but small volume ("salesforce whatsapp integration" 190/month in total). They come in weeks 7–13. |

---

## 2. Prioritised 90-day page roadmap

**How the ranking works:** expected leads = searches in markets Support.Monster serves × chance of reaching the top 5 within 90 days × buyer fit (a support or ops decision-maker, not a developer or consumer).

All URLs sit under `https://support.monster`, without trailing slashes, to match the existing site.

| # | Query (plus close variants) | Searches/month | Who ranks now | URL and action | Ship |
|---|---|---|---|---|---|
| 1 | whatsapp business api pakistan (whatsapp api pakistan, whatsapp business api provider, whatsapp api pricing pakistan) | ~400 vendor + ~1,600 cost (PK) | Meta's rate card, small local agencies | `/whatsapp-business-api/pakistan`: **built (Deliverable 1)**. Move it onto support.monster, link it from the homepage, request indexing. | Week 1 |
| 2 | whatsapp business api uae (…dubai) | ~100 named; "whatsapp business api" gets 720 in AE and is localised | Small local agencies (doodletech, greenadsglobal, wabamanager) | `/whatsapp-business-api/uae`: new page from the template, with English and Arabic voice notes and AED costs. Bids are 1,329–2,824 PKR vs 37–237 PKR in Pakistan. | Week 4 |
| 3 | wati alternative (wati pricing) | 240 (US 170, +600% YoY) + 270 | Reddit and other vendors' alternative pages; `/vs-wati` at 31.4 | `/vs-wati`: upgrade. Add "alternative" to the title, a dated WATI pricing breakdown, a "when WATI is the better fit" section, an answer-first intro and a switching-cost table. | Week 3 |
| 4 | whatsapp business api saudi arabia | ~50 named; head term 590 in SA | Regional players (taqnyat, agent.sa, deewan) and Meta's pricing page | `/whatsapp-business-api/saudi-arabia`: new page from the template, with Arabic content and SAR costs. | Week 6 |
| 5 | whatsapp business api provider | 360 | Not checked; the head-term results are Meta, Twilio, AiSensy, WATI | `/whatsapp-business-api`: new hub. Explains what a provider does and who is managed vs self-serve, with a country table linking to every country page. | Week 4 |
| 6 | whatsapp business api pricing (whatsapp api pricing, whatsapp api cost) | 1,080 + 1,380 | Meta, developers.facebook.com, Twilio, AiSensy, WATI | `/whatsapp-business-api/pricing`: new page with Meta's rates for every market served, a monthly cost calculator and a "checked on" date. It's also the main data asset for answer engines (section 4). | Week 7 |
| 7 | whatsapp ai agent (whatsapp ai agent for customer support) | 500 (+320% PK, +333% US, +420% GB) | Meta, WATI, AiSensy, SleekFlow | `/whatsapp-ai-agent`: rebuild of `/whatsapp-chatbot` (301 the old URL, which has 0 impressions). Present it as a managed agent: model choice, CRM lookups, handoff, voice notes. | Week 8 |
| 8 | salesforce whatsapp integration | 190 (US 110, GB 50) | Not checked yet | `/integrations/salesforce`: new page. Covers objects read and written, the handoff into Service Cloud, setup steps and limits. US bids are 2,490–8,642 PKR. | Week 9 |
| 9 | respond io alternative (respond io pricing) | 50 + GSC impressions at 82 | Not checked yet | `/vs-respond-io`: upgrade, same pattern as `/vs-wati`. It already ranks at 17 on average. | Week 10 |
| 10 | zendesk whatsapp integration | 90 | Not checked yet | `/integrations/zendesk`: new page, linked both ways with `/vs-zendesk`. Bids go up to 38,418 PKR in the US. | Week 12 |

**Weeks 1–2, before any new page:**
- Add Organization schema sitewide.
- Add canonicals to the 8 pages missing them.
- 301 trailing-slash URLs.
- Canonical `/plans` to `/pricing`.
- Put "WhatsApp" in the homepage title.
- Verify Bing Webmaster Tools.
- Ship the GA4 tracking described in `TRACKING_SPEC.md`.

---

## 3. Programmatic engine: WhatsApp Business API by country

### URL pattern and linking

```
/whatsapp-business-api                      hub: managed provider, country table
/whatsapp-business-api/pricing              data page: rates for every market served
/whatsapp-business-api/{country}            spoke: pakistan, uae, saudi-arabia, qatar, kuwait, uk …
```

- **Slugs** use the form people actually search: `uae` and `uk`, not the full official names. They're lowercase, with hyphens and no trailing slash.
- **No combinations of country with industry or country with integration.** Those pages would be near-duplicates. Industry and integration pages stay at their own URLs and link to the country pages.

**Hub and spoke links:**

| From | To |
|---|---|
| Homepage (nav or footer "WhatsApp API" column) | Hub plus the top 3 markets. Every country page is at most 2 clicks from home. |
| Hub | Every live country page (table: country, marketing and utility rate, currency, languages), plus the pricing page |
| Each country page | Hub (breadcrumb and body), pricing page, 2–3 sibling markets in the same region (GCC: UAE ↔ Saudi Arabia ↔ Qatar ↔ Kuwait), the `/vs-` pages for competitors that rank in that country, relevant industry pages, `/integrations/*` once live |
| Industry, compare and integration pages | The country pages for markets they mention |

Breadcrumb and BreadcrumbList schema: Home → WhatsApp Business API → {Country}. The Pakistan prototype currently has Home → page, because the hub doesn't exist yet.

### Data per country page

Each country is one typed record in the repo, like `META_RATES_PK` in `lib/site.ts`. **The build fails if a required field is missing**, so a half-finished country can't ship.

| Field | Required | Source | Where it appears |
|---|---|---|---|
| Country name, slug, ISO code, dialling code, currency | Yes | Fixed | Title, H1, number format in examples |
| Meta rate per category (marketing, utility, authentication, authentication-international, service), source URL, date checked | Yes | Meta's rate card | Rate table, pricing FAQ, Offer schema |
| Exchange rate and its date | Yes | Central bank or a published FX feed | Local-currency cost examples |
| Worked monthly cost example | Yes (computed) | Rates × a volume the team picks for that market | Cost section |
| Languages and scripts the agent handles, voice-note languages | Yes | Delivery team | Hero thread, comparison table, FAQ |
| The words buyers in that market use | Yes | Keyword Planner per market | Title, H1, intro, H2s |
| 6–10 local questions | Yes | GSC queries and sales-call notes for that country | FAQ and FAQPage |
| Local competitor set | Yes | Who ranks for the country query | Comparison column, links to `/vs-` |
| Local proof: a case study, a customer, or a named engineer who has deployed there | Yes | Sales and delivery | Proof section |
| Reviewer (named engineer) and review date | Yes | Delivery team | Byline, `reviewedBy` and `lastReviewed` on WebPage |
| Telecom regulator and messaging rules (PTA, TDRA, CST) and data-protection law in force | Optional | Regulator sites | Compliance FAQ |
| Business-verification documents commonly accepted | Optional | Onboarding team's own cases | Setup steps |
| Number porting and availability notes | Optional | Onboarding team | "Keep your number" FAQ |

**Rules against thin or duplicate pages:**
- **Demand gate:** a country only gets a page if Keyword Planner shows measurable demand for country-named or localised API and pricing terms, *and* Support.Monster can onboard customers there.
- **Uniqueness check in CI:** compare each page's visible text with its nearest sibling (5-word shingles). If more than 50% overlaps, the page ships `noindex` and the build warns until the copy is rewritten.
- **Pace:** at most 3 new country pages a fortnight, each checked with GSC URL Inspection before the next batch. That way indexing problems show up early.

### Canonicals, sitemaps and freshness

- **Canonicals.**
  - Every page has a self-referencing absolute canonical: `https`, no `www`, lowercase, no trailing slash.
  - Trailing-slash and uppercase variants 301 to the clean URL.
  - The calculator and currency toggle keep their state client-side. Any query string (`?currency=`, UTMs) canonicalises to the clean URL.
- **Languages.**
  - One URL per country per language.
  - Arabic pages for the UAE and Saudi Arabia go at `/ar/whatsapp-business-api/{country}`, with `hreflang` `ar-AE`/`en-AE` (and so on) and `x-default` pointing at the hub.
  - They only launch once a human has fully translated them. Machine translation alone isn't enough.
- **Retiring a country:** 301 to the hub and drop it from the sitemap the same day.
- **Sitemaps.**
  - `/sitemap.xml` becomes a sitemap index pointing to `/sitemaps/core.xml`, `/sitemaps/whatsapp-business-api.xml` and later `/sitemaps/integrations.xml`.
  - Each one is generated at build time from the same records, so it only lists pages that are built, indexable, canonical and return 200.
  - A separate engine sitemap means GSC reports indexing coverage for the engine on its own.
  - `lastmod` is the date rates or copy last changed, never the build time.
  - Submit to GSC and Bing Webmaster Tools, and ping IndexNow on every change.
- **Freshness.**
  - A scheduled job checks Meta's rate card every month, and straight away when Meta announces a change. Any difference opens a pull request that updates the record, the "checked" date and `dateModified`.
  - A page whose rates haven't been checked for 45 days goes to the owner for review.
- **E-E-A-T.**
  - Every country page is reviewed each quarter by the named engineer.
  - Every number links to its source (Meta, support.monster/pricing, or first-party data with a date).
  - Each page keeps a short visible changelog.

---

## 4. AEO and E-E-A-T: three upgrades for days 1–60

### 1. Make Support.Monster a clear entity, readable by answer engines (days 1–14)

- **Organization schema on every page.**
  - One `@id` (`https://support.monster/#organization`), with `parentOrganization` Bykea, `logo` and `knowsAbout`.
  - `sameAs` lists the Instagram and Facebook profiles the site already links to (through `ig.me` and `m.me`). Add a LinkedIn company page and directory profiles as they're created; the site links to none today.
  - Every commercial page references it as `provider` in its Service markup.
- **Engineers as people.** Add Person entries for the engineers who review pages, with LinkedIn `sameAs`. This backs up the "run by our engineers" claim the brand rests on.
- **Homepage title with the category in it**, so Google ties the brand to WhatsApp: for example "WhatsApp AI customer support, run by engineers | Support.Monster".
- **Crawl access.**
  - Verify Bing Webmaster Tools and turn on IndexNow, because ChatGPT search and Copilot use Bing's index.
  - Confirm that bot rules at the CDN or firewall don't block OAI-SearchBot, PerplexityBot, ClaudeBot or Google-Extended. `robots.txt` already allows everything.

### 2. Publish data worth citing (days 15–45)

- **`/whatsapp-business-api/pricing`:** Meta's rate for every market Support.Monster serves.
  - In an HTML table, with the date checked and a link to Meta.
  - A CSV download, plus Dataset schema.
  - Refreshed monthly by the job in section 3.

  When someone asks "how much does the WhatsApp API cost in the UAE", answer engines lean on dated tables like this.
- **A Bykea case study**, using only numbers the team will sign off on:
  - conversations a month
  - share resolved by AI
  - handoff rate
  - languages
  - first-response time

  This is the strongest proof the company has. Right now it's one sentence on `/whatsapp-marketing`, and the homepage mentions Bykea only in its title and logo.

### 3. Rewrite commercial pages as answer blocks, and measure citations (days 30–60)

- **Restructure** the `/vs-` pages, industry pages and `/whatsapp-calling`:
  - Each H2 is a buyer's question.
  - The first 40–60 words answer it directly and name Support.Monster.
  - Comparison facts go in HTML tables.
  - Add a "when {competitor} is the better fit" section; balanced comparisons are more believable to buyers and to answer engines.
  - Each page shows a reviewer and a date, and its visible FAQ matches its FAQPage markup.
- **Get corroboration on other sites.**
  - Complete G2 and Capterra profiles.
  - Get a listing in Meta's partner directory.
  - Engineers publish posts under their own names.

  Answer engines check claims against mentions on other sites.
- **Measure it.**
  - Run a fixed set of about 30 buyer prompts every week in ChatGPT, Perplexity, Gemini and Google AI Overviews. Examples: "best WhatsApp Business API provider in Pakistan", "WATI alternative with an AI agent", "WhatsApp AI agent that works with Salesforce".
  - Log whether Support.Monster is cited, and which URL.
  - Compare against the `ai_referral` traffic source in GA4. The tracking code already tags ChatGPT, Perplexity, Gemini, Copilot and Claude referrals (`lib/track.ts`).

---

## How we'll know it's working

| Leading indicator (weekly) | Baseline | Source |
|---|---|---|
| Country and roadmap pages indexed | 0 | GSC page indexing, engine sitemap |
| Non-brand impressions and clicks | At most 4 clicks went to pages other than the homepage | GSC, with brand terms filtered out |
| Average position for the 10 roadmap queries | Not ranking, except `/vs-` at 17–31 | GSC |
| Answer-engine citations across the 30 prompts | Not measured yet | The weekly prompt log |

**North Star (weekly):** booked deployment reviews, callbacks and live demo starts where first touch is organic or AI referral. These are tracked as described in `TRACKING_SPEC.md`.
