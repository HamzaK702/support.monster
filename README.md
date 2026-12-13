# Support.Monster: WhatsApp Business API Pakistan page

This is a case-study build for Support.Monster's Technical Web Growth Engineer role. It is one landing page, `/whatsapp-business-api/pakistan`, that sells AI customer support to businesses in Pakistan who search for WhatsApp Business API access.

- **Live:** https://supportmonster.vercel.app/whatsapp-business-api/pakistan
- **Stack:** Next.js 16 (App Router). The page is prerendered as static HTML; the callback form posts to one route handler.
- **Design:** matches support.monster's light subpage theme. See [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- **SEO:**
  - title, meta description, self-referencing canonical, Open Graph and Twitter tags
  - JSON-LD graph: Organization, WebPage, Service, BreadcrumbList and FAQPage
  - [`public/robots.txt`](public/robots.txt) and [`public/sitemap.xml`](public/sitemap.xml)
- **Answer engines:** a definition block, an app vs API vs Support.Monster comparison table, a Pakistan rate table (Meta's rate card and the date it was checked are cited in the pricing FAQ answer), and 10 questions and answers.
- **Tracking:** every CTA pushes to `window.dataLayer` with page path, page category, market, the chosen solution and integration, and first- and last-touch attribution. The code is in [`lib/track.ts`](lib/track.ts) and [`components/Tracking.tsx`](components/Tracking.tsx). Callback leads carry the same attribution to the CRM webhook. The live page sends these events to GA4 (`G-VPWL7BCJ6K`) through GTM (`GTM-PH9723DV`). Full spec: [TRACKING_SPEC.md](TRACKING_SPEC.md).
- **Growth plan:** [GROWTH_PLAN.md](GROWTH_PLAN.md), covering the diagnosis, the move to Next.js, the 90-day page roadmap, the programmatic engine, the answer-engine upgrades, and off-page SEO and content on other platforms.
- **AI workflow:** [AI_WORKFLOW.md](AI_WORKFLOW.md), covering how the work was done with Claude Code, from the data to the live page.

## Run it

```bash
npm install
```

```bash
npm run dev
```

```bash
npm test
```

```bash
npm run build && npm start
```

## Environment variables

| Name | Default | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | `https://supportmonster.vercel.app` | Base for the canonical URL, OG tags and JSON-LD. Also update `public/robots.txt` and `public/sitemap.xml` if this changes. |
| `NEXT_PUBLIC_CALENDLY_URL` | `https://calendly.com/maayr` | Booking link for "Book a 30-minute deployment review" |
| `NEXT_PUBLIC_GTM_ID` | none (`GTM-PH9723DV` on the live deployment) | Loads Google Tag Manager after the page has loaded. Without it, events still go to `window.dataLayer`. It's inlined at build time, so redeploy after changing it. |
| `CALLBACK_WEBHOOK_URL` | none | Where callback requests are POSTed as JSON, for example a CRM or Zapier hook. Without it, the form validates the request and tells the visitor it is a demo. |

## Data sources

- **Meta's Pakistan message rates:** business.whatsapp.com/products/platform-pricing, checked 12 December 2026.
- **Support.Monster facts:** plans, integrations, LLM billing, handoff, languages and Meta Business Partner status are taken from support.monster's own pages and FAQs on the same date.
