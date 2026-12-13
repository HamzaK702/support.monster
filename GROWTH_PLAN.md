# Support.Monster: 90-day organic and programmatic SEO plan

**Goal:** turn organic search into weekly booked deployment reviews, callbacks and live AI demos from support leaders, ops leaders and CTOs.

**Sources used**
- The Google Search Console export: 26 Oct – 22 Nov 2026, web search, 28 days.
- A crawl of all 18 URLs in `support.monster/sitemap.xml` on 12 Dec 2026.
- Google Keyword Planner: Dec 2025 – Nov 2026, in Pakistan, UAE, Saudi Arabia, UK and US.
- Google results pages for each market.
- The live site's HTML and response headers, checked on 14 Dec 2026.
- A Reddit search of WhatsApp API communities on 14 Dec 2026.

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
7. **The site is static HTML with no framework or CMS.**
   - Pages are plain HTML, CSS and JS files served by nginx, with asset versions in query strings (`home.css?v=30`, `home.js?v=17`).
   - Fonts load from a render-blocking Google Fonts stylesheet: Plus Jakarta Sans in 5 weights and Roboto Mono in 3.
   - The gaps in findings 2 and 3 (schema on one page, canonicals on 7 of 15) fit pages that are maintained one at a time, without a shared layout.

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

### First: move support.monster to Next.js (weeks 1–2)

Before building any new page, rebuild the 18 existing URLs in Next.js, the stack this prototype already uses. URLs, design, copy and the chat and voice widgets all stay the same, so nothing needs a redirect.

**Why this comes first**
- **Technical SEO becomes the default.**
  - One shared layout gives every page a canonical, Organization schema, Open Graph tags and breadcrumbs.
  - The sitemap is generated from the routes, and trailing-slash and uppercase URLs 301 from one config rule.
  - Crawl findings 2 and 3 are fixed on every page at once, and no new page can ship without them.
- **Faster pages.**
  - Pages are pre-rendered to static HTML.
  - Fonts are self-hosted with `next/font` instead of the render-blocking Google Fonts stylesheet.
  - The chat widget and other scripts load after the page is usable, and images are resized for each screen.
  - The Pakistan page built this way scores 100 in all four mobile Lighthouse categories. `/vs-wati` scores 88 for performance today, and 55% of impressions are on mobile.
- **The programmatic engine needs a build step.** Section 3 generates pages from typed records and fails the build when a field is missing. Static HTML files can't do that.
- **Faster iteration with agentic coding.**
  - In a typed codebase with shared components, a coding agent such as Claude Code can draft a country page, a `/vs-` rewrite or a schema fix in hours. This repo was built that way: the page, its schema, the tracking and the tests.
  - Automated checks catch the agent's mistakes before anything goes live. Every pull request runs TypeScript, lint, tests, a mobile Lighthouse budget of 90 and the duplicate-text check from section 3, and gets a preview URL that a person reviews before merging.
  - That pace is what lets the roadmap below ship roughly one page a week.

**How to move without losing rankings**
1. Crawl the live site with Screaming Frog or the Ahrefs or Semrush site audit. Save every URL's status code, title, meta description, canonical, H1 and schema.
2. Rebuild page by page, keeping URLs and copy. The only intended changes are the fixes above.
3. Crawl the staging build and compare it with the saved crawl before switching DNS.
4. Hosting can stay on the current nginx server, with Next.js running behind it, or move to Vercel.
5. After launch, resubmit the sitemap to GSC and Bing, and check Page indexing and 404s daily for two weeks.

**Also in weeks 1–2**
- Put "WhatsApp" in the homepage title.
- Canonical `/plans` to `/pricing`.
- Verify Bing Webmaster Tools.
- Ship the GA4 tracking described in `TRACKING_SPEC.md`.
- Pull the Ahrefs or Semrush baseline (section 5).

### The 10 pages

**How the ranking works:** expected leads = searches in markets Support.Monster serves × chance of reaching the top 5 within 90 days × buyer fit (a support or ops decision-maker, not a developer or consumer). The "Expected impact" column gives the result for each row.

All URLs sit under `https://support.monster`, without trailing slashes, to match the existing site.

| # | Query (plus close variants) | Searches/month | Who ranks now | URL and action | Expected impact | Ship |
|---|---|---|---|---|---|---|
| 1 | whatsapp business api pakistan (whatsapp api pakistan, whatsapp api pricing pakistan, and "whatsapp business api provider" searched in Pakistan) | ~400 vendor + ~1,600 cost (PK) | Meta's rate card, small local agencies | `/whatsapp-business-api/pakistan`: **built (Deliverable 1)**. It moves over with the rest of the site in the Next.js rebuild. Then link it from the homepage and request indexing. | **High.** The most demand we can win, from the market that already finds the site, against small local agencies | Week 2 |
| 2 | whatsapp business api uae (…dubai) | ~100 named; "whatsapp business api" gets 720 in AE and is localised | Small local agencies (doodletech, greenadsglobal, wabamanager) | `/whatsapp-business-api/uae`: new page from the template, with English and Arabic voice notes and AED costs. Bids are 1,329–2,824 PKR vs 37–237 PKR in Pakistan. | **High.** Few searches, but each lead is worth 10–30× a Pakistan lead, and only small agencies rank | Week 4 |
| 3 | wati alternative (wati pricing) | 240 (US 170, +600% YoY) + 270 | Reddit and other vendors' alternative pages; `/vs-wati` at 31.4 | `/vs-wati`: upgrade. Add "alternative" to the title, a dated WATI pricing breakdown, a "when WATI is the better fit" section, an answer-first intro and a switching-cost table. | **High.** Searchers are already choosing a vendor, the search is growing fast, and the page already exists | Week 3 |
| 4 | whatsapp business api saudi arabia | ~50 named; head term 590 in SA | Regional players (taqnyat, agent.sa, deewan) and Meta's pricing page | `/whatsapp-business-api/saudi-arabia`: new page from the template, with Arabic content and SAR costs. | **Medium.** A high-value market, but few named searches and Arabic copy to write first | Week 6 |
| 5 | whatsapp business api provider (outside Pakistan) | 250 (US 210); the other 110 are in Pakistan and go to row 1 | Meta (2 pages), Twilio, Reddit, AiSensy, Infobip, WATI (US results) | `/whatsapp-business-api`: new hub. Explains what a provider does and who is managed vs self-serve, with a country table linking to every country page. | **Medium.** Large vendors hold the top results; the hub's main job is to pass authority to the country pages | Week 4 |
| 6 | whatsapp business api pricing (whatsapp api pricing, whatsapp api cost) | 1,080 + 1,380 | Meta, developers.facebook.com, Twilio, AiSensy, WATI | `/whatsapp-business-api/pricing`: new page with Meta's rates for every market served, a monthly cost calculator and a "checked on" date. It's also the main data asset for answer engines (section 4). | **Medium.** The most searches, but Meta and Twilio hold the top 5, and many searchers are only checking costs | Week 7 |
| 7 | whatsapp ai agent (whatsapp ai agent for customer support) | 500 (+320% PK, +333% US, +420% GB) | Meta, WATI, AiSensy, SleekFlow | `/whatsapp-ai-agent`: rebuild of `/whatsapp-chatbot` (301 the old URL, which has 0 impressions). Present it as a managed agent: model choice, CRM lookups, handoff, voice notes. | **Medium.** Strong buyer fit and growing fast, but Meta and funded vendors hold the results | Week 8 |
| 8 | salesforce whatsapp integration | 190 (US 110, GB 50) | Salesforce's own pages (Trailhead, AppExchange), Salesforce Ben, watbox.ai (US results) | `/integrations/salesforce`: new page. Covers objects read and written, the handoff into Service Cloud, setup steps and limits. US bids are 2,490–8,642 PKR. | **Low.** Few searches, though each is a valuable enterprise buyer | Week 9 |
| 9 | respond io alternative (respond io pricing) | 50 + GSC impressions at 82 | SleekFlow, Reddit, small vendors' alternative pages (cxwizard, chatarmin) (US results) | `/vs-respond-io`: upgrade, same pattern as `/vs-wati`. It already ranks at 17 on average. | **Low.** Very few searches, but a cheap upgrade of a page that already ranks | Week 10 |
| 10 | zendesk whatsapp integration | 90 | Zendesk's own pages, activepieces, Reddit, oapps.io (US results) | `/integrations/zendesk`: new page, linked both ways with `/vs-zendesk`. Bids go up to 38,418 PKR in the US. | **Low.** Few searches, high US bids | Week 12 |

- **One query, one page.** Google localises "whatsapp business api provider". Searches from Pakistan go to the Pakistan page; searches from everywhere else go to the hub. The two pages link to each other, so they support each other instead of competing.
- **Ship order follows effort, not rank.** For example, the `/vs-wati` upgrade (rank 3) ships before the UAE page (rank 2) because the page already exists.
- **Rows 5 and 8–10** were checked on Google on 14 Dec 2026 with US results. Google showed an AI Overview for all four queries.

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

  Answer engines check claims against mentions on other sites. Section 5 covers links and content on other platforms in full.
- **Measure it.**
  - Run a fixed set of about 30 buyer prompts every week in ChatGPT, Perplexity, Gemini and Google AI Overviews. Examples: "best WhatsApp Business API provider in Pakistan", "WATI alternative with an AI agent", "WhatsApp AI agent that works with Salesforce".
  - Log whether Support.Monster is cited, and which URL.
  - Compare against the `ai_referral` traffic source in GA4. The tracking code already tags ChatGPT, Perplexity, Gemini, Copilot and Claude referrals (`lib/track.ts`).

---

## 5. Off-page SEO and content on other platforms

The pages in section 2 only rank if other sites vouch for them. Answer engines also quote forums, videos and posts, not just company sites. This section runs alongside the roadmap from week 1.

### Tools: Ahrefs or Semrush

One of the two is enough. Pick on price and which one the team already knows; both cover everything below. Google Search Console, Bing Webmaster Tools, Keyword Planner and the free version of Screaming Frog cover the rest.

| Job | What it gives us | When |
|---|---|---|
| Baseline | Referring domains and authority score for support.monster, and for the sites ranking on the roadmap queries (intellicon, wetarseel, WATI, AiSensy) | Week 1 |
| Rank tracking | Daily positions for the 10 roadmap queries in Pakistan, the UAE, Saudi Arabia, the UK and the US. GSC hides 76% of queries and reports with a delay. | From week 1 |
| Keyword gap | Queries competitors rank for and support.monster doesn't, with keyword difficulty. It checks the Keyword Planner volumes before each page is built. | Before each new page |
| Link gap | Sites that link to two or more competitors but not to support.monster. This becomes the outreach list. | Monthly |
| Site audit | A weekly crawl that catches missing canonicals, broken links and 404s, especially after the Next.js move | Weekly |
| Mentions | Alerts when the brand is mentioned. Unlinked mentions get a polite request for a link. Both tools now also track brand mentions in AI answers, next to the manual prompt log in section 4. | Ongoing |

### Backlinks

**Rules.**
- Earned and editorial links only.
- No paid links, link networks or link swaps. They break Google's spam policies, and one manual action would undo the whole plan.
- Anchor text is mostly the brand name or the URL.

**Where links come from, easiest first:**
1. **Links the company controls.**
   - Bykea's website, careers and engineering pages linking to support.monster as a Bykea company, if they don't already.
   - Founders' and engineers' LinkedIn profiles.
   - The Instagram and Facebook profiles.
2. **Directories and partner listings.**
   - Meta's Business Partner directory, G2, Capterra and GetApp, Product Hunt, Crunchbase and SaaSworthy.
   - The Zendesk, HubSpot and Salesforce AppExchange marketplaces, once an integration is packaged as a listed app.
3. **Data people want to cite.**
   - The pricing page and its CSV (section 4), pitched to writers who cover WhatsApp API costs. Monthly updates keep the links deserved.
   - The Bykea case study, pitched to Pakistan tech press such as TechJuice and ProPakistani.
4. **Engineers' bylines.** Guest posts and podcast appearances on customer support, CX and WhatsApp topics, under their own names.
5. **Competitor gaps.**
   - Sites from the link gap report.
   - Pages that link to dead or outdated rate pages. Offer the dated rate table as the replacement.

**Target for day 90:** 25 new referring domains from relevant sites, measured against the week-1 baseline.

### Content on Reddit, YouTube, Facebook and other platforms

**Why.**
- Google already shows Reddit threads for "wati alternative" alongside vendor pages (section 2, row 3).
- r/WhatsappBusinessAPI (about 10,600 members) has buyers asking for what Support.Monster sells. One example from October 2026: a team with 6 people answering chats asked for a Twilio alternative they wouldn't have to build themselves, and got 22 replies.
- Threads and videos that rank in Google get quoted in AI Overviews and other answer engines.
- These platforms also send traffic of their own, which doesn't depend on Google rankings.

**One source, many formats.** Every new page or dataset gets cut into a video, a Reddit or Quora answer, a LinkedIn post and a Facebook post in Urdu or English.

| Platform | What to publish | Who posts | How it helps search and AI answers |
|---|---|---|---|
| Reddit | Answers in r/WhatsappBusinessAPI and in Pakistani business and startup communities: pricing math, setup problems, when a managed provider is and isn't worth it. Link only when the page is the best answer, and follow each subreddit's rules. r/WhatsappBusinessAPI has a "Services Welcome" flair for vendor posts. | Engineers, from their own accounts, saying they work at Support.Monster | Threads rank in Google for comparison queries, and AI answers quote them |
| YouTube | 3–6 minute videos named after roadmap queries: "WhatsApp Business API cost in Pakistan", "WATI vs a managed AI agent", "WhatsApp AI agent with Salesforce", and a demo of the agent handling an Urdu voice note. Each has chapters, captions and a link to its page. | A named engineer on screen | Videos appear in Google results and AI Overviews. Embed each one on its page with VideoObject schema. |
| LinkedIn | A company page (the site links to none today), plus engineers' posts and articles: deployment lessons, Meta rate changes, case study numbers | Engineers and founders | Reaches support and ops leaders directly. Public posts are indexed, and the profiles become `sameAs` links for the Organization entity. |
| Facebook and Instagram | Short Urdu and English videos on the existing pages, and answers in Pakistani SME, e-commerce and D2C groups that allow it | Marketing | Mostly direct leads and brand searches. Group posts sit behind a login, so search engines and AI rarely see them. |
| Quora | Answers to questions like "best WhatsApp API provider in Pakistan", using the pricing table | Engineers | Answers rank in Google and get quoted in AI answers |

**Rules.**
- Real people with real accounts, who say who they work for.
- No fake reviews, sock-puppet accounts or bought upvotes. Reddit bans them, and being caught would cost more than the traffic is worth.

**Weekly cadence:**
- 1 YouTube video
- 3–5 Reddit or Quora answers
- 2 LinkedIn posts
- 2 Facebook or Instagram posts

**Measuring it.**
- Every link carries UTM tags: `utm_source` set to reddit, youtube, linkedin, facebook or quora, `utm_medium=social`, and `utm_campaign` set to the page slug. `lib/track.ts` already stores first-touch and last-touch source, medium and campaign, and attaches them to every event, so a booked review can be traced back to the thread or video it started from.
- The weekly prompt log in section 4 also records when an AI answer cites one of our threads or videos, not just one of our pages.

---

## How we'll know it's working

| Leading indicator (weekly) | Baseline | Source |
|---|---|---|
| Country and roadmap pages indexed | 0 | GSC page indexing, engine sitemap |
| Non-brand impressions and clicks | At most 4 clicks went to pages other than the homepage | GSC, with brand terms filtered out |
| Average position for the 10 roadmap queries | Not ranking, except `/vs-` at 17–31 | GSC |
| Answer-engine citations across the 30 prompts | Not measured yet | The weekly prompt log |
| Mobile Lighthouse performance on migrated pages | `/vs-wati` at 88 | Lighthouse on every pull request |
| Referring domains from relevant sites | Pulled in week 1 | Ahrefs or Semrush |
| Visits and leads from Reddit, YouTube, LinkedIn, Facebook and Quora | Not measured yet | GA4, by UTM source |

**North Star (weekly):** booked deployment reviews, callbacks and live demo starts where first touch is organic or AI referral. These are tracked as described in `TRACKING_SPEC.md`.
