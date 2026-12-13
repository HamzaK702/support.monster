# AI workflow

This is how I worked on the case study with Claude Code (Claude Opus 5.5), from the raw data to the live page. It took about a day and a half, from 12 to 13 December 2026.

## 1. Start with the data, and question it

- I gave Claude the brief and the full Search Console export: Chart, Countries, Devices, Filters, Pages, Queries and Search appearance. Then I asked what it showed.
- **Claude's first pick was a WhatsApp AI agent page. I asked why**, and whether more data would make the choice better.
- **We pulled more data through the browser.**
  - Search volumes and bids from Google Keyword Planner for Pakistan, the UAE, Saudi Arabia, the UK and the US.
  - The Google results for each market, to see who already ranks.
- **I pushed back on individual ideas:**
  - Does `/pricing` rank for anything? Would a cost page bring buyers, or just clicks? It only ranks for brand searches, so it was dropped.
  - Which keywords would the page actually rank for?
  - Should an AI customer support business target WhatsApp API terms at all?
- **The data led to `/whatsapp-business-api/pakistan`.** Before building, I checked it against every requirement in the brief. The reasoning, and the pages that lost out, are in [GROWTH_PLAN.md](GROWTH_PLAN.md) section 1.

## 2. Analyse the existing site and set the design principles

I used three Claude Code skills before writing any code:

| Skill | What it did here |
|---|---|
| **grill-me** | Stress-tested the page choice and the plan with hard questions until every decision had a reason |
| **ui-ux-pro-max** | Audited support.monster's existing pages (colours, type, spacing, components and tone) so the new page looks like part of the site |
| **ponytail** | Kept the build small: plain CSS, no UI library, no extra dependencies, and the least code that does the job |

- **We crawled all 18 URLs in support.monster's sitemap.** We checked titles, H1s, canonicals, schema and word counts. The findings are in GROWTH_PLAN.md section 1.
- **We wrote the design principles down** in [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) before building, so the page would match support.monster's look.

## 3. Build the page in Next.js

- **Stack.** Next.js with the App Router, which pre-renders the page to static HTML for search engines and fast loads.
- **The page.** Built with Claude Code, with:
  - three ways to convert: book a review, request a phone callback, or try the live AI agent
  - JSON-LD, the canonical and Open Graph tags
  - robots.txt and sitemap.xml
  - a comparison table and an FAQ written for answer engines
- **Deployment.** A public GitHub repo, deployed on Vercel.
- **The two documents.** We wrote GROWTH_PLAN.md and TRACKING_SPEC.md, then set up GTM and GA4 in the browser to match the spec.

## 4. Review and polish

- **Mobile Lighthouse ran on the live page after every change.** The final run scores 100 in all four categories.
- **The page looked cluttered with text.** Design passes with the unslop skill, plus hand-drawn SVG icons and an app vs API diagram, replaced the text-heavy blocks.
- **A final audit against the brief** found a missing `<article>` landmark and Shopify missing from the integrations. Both were fixed.

## 5. What I checked myself

- **Every GSC number** in GROWTH_PLAN.md was recalculated from the CSVs: 28 clicks, 120 impressions, 79% of clicks from Pakistan.
- **Product facts** were checked against support.monster's own pages: plans, prices, integrations, direct LLM billing, human handoff and Meta Business Partner status. Claims that couldn't be confirmed were cut.
- **Meta's Pakistan message rates** were checked against Meta's rate card on 12 December 2026.
- **Tracking was tested on the live site.**
  - GA4 Realtime showed the page's events arriving with all their parameters.
  - 8 automated tests cover attribution and the callback form.
  - The two lead events weren't fired live, because that would book real calls on Support.Monster's calendar.
