# Support.Monster design system, as captured from the live site

Captured on 12 December 2026 from `support.monster/css/custom.css`, `compare.css` and `home.css`, and from the computed styles on `/`, `/whatsapp-marketing` and `/vs-wati`. This build uses these values so the new page looks like part of the existing site.

## Two themes

| Theme | Used on | Background | Text |
|---|---|---|---|
| Dark | Homepage only (`home.css`, `--h-*` tokens) | `#08070c` | `#f4f1f8` |
| Light | Every subpage: solutions, industries, compare, pricing | Mist `#f4f6fb`, white sections | Slate `#111827` |

A country landing page is a subpage, so this build uses the **light theme**.

## Colour tokens (light theme)

| Token | Value | Used for |
|---|---|---|
| `--primary` (indigo-600) | `#820076` | Links, eyebrows, focus rings, highlighted table column border |
| `--primary-soft` (indigo-50) | `#fbe4f6` | Eyebrow pill background, highlighted table column, proof band |
| `--grad-primary` | `135deg, #820076 → #ec1fa8` | Primary buttons, gradient words in the H1, card top bars, highlighted table header |
| `--grad-splash` | radial `#c71890 → #820076 → #40003c` | Closing call-to-action band |
| `--grad-app-bg` | two faint magenta radials on mist | Hero background |
| `--bg` mist | `#f4f6fb` | Page background |
| `--surface` | `#ffffff` | Cards, alternating sections |
| `--surface-2` cloud | `#eef1f7` | Table headers, footer |
| `--border` / `--border-strong` | `#e6e9f2` / `#cfd4e0` | Card borders / inputs, secondary buttons |
| `--fg-1` / `--fg-2` | `#111827` / `#434b5e` | Headings / body copy |
| `--positive` | teal | Tick marks |
| WhatsApp green | `#25d366` | Floating WhatsApp button only |

**Deliberate change:** the site uses stone-400 `#8992a6` for muted text, which fails WCAG AA contrast (about 3.3:1) on white. This build uses slate-500 `#5b6478` for that role, which keeps the same look and passes Lighthouse accessibility.

## Typography

- **Family:** Plus Jakarta Sans 400–800. Roboto Mono appears only on the dark homepage, so this build doesn't load it. The font is self-hosted through `next/font`, which removes the Google Fonts request and any layout shift when the font swaps in.
- **H1:** 54px desktop, 800 weight, tight tracking (−0.025em), line height about 1.08. One phrase is set in the primary gradient (`.wm-grad` on the site, `.grad` here).
- **H2:** 40–44px desktop, 800 weight, −0.02em.
- **H3:** 19–22px, 700 weight.
- **Lead paragraph:** 20px, line height 1.55, colour `--fg-2`.
- **Eyebrow:** a 13px, 800-weight pill on `--primary-soft` in hero sections, and a 13px uppercase primary label above section titles.
- **Body:** 15–17px; tables 14–15px.

## Shape, depth and motion

- **Radii:** 8, 12, 16 and 24px, plus pill (9999px). Buttons and eyebrows are pills; cards use 16px; the chat mock uses 24px.
- **Shadows:**
  - `--shadow-card`: a soft two-layer shadow with an inset white highlight.
  - `--shadow-lifted`: used for floating elements.
  - `--shadow-fab`: the magenta glow under primary buttons.
- **Glass header:** sticky, white at 85% opacity with `backdrop-filter: saturate(1.6) blur(20px)` and a bottom border.
- **Motion:** 120–240ms with `cubic-bezier(0.2, 0, 0, 1)`. Buttons scale to 1.03 on hover and 0.97 on press. All of this is turned off under `prefers-reduced-motion`.

## Where this build departs from the site

An unslop pass on 12 December 2026 (two runs, using [unslop](https://x.com/heydamir) by Damir Sokolovsky, CC BY 4.0) took out the parts of the site's style that read as AI-generated. The brand colour, typeface, neutrals and page structure are unchanged.

| Site | This build |
|---|---|
| Gradient words in the H1 (`.wm-grad`) | Solid `#820076`, as the site's own compare pages do with `.accent-text` |
| Headings at 800, H3 at 700 | 600 for every heading and button |
| Eyebrow pill above the H1, uppercase tracked labels above sections and on tags | Removed; tags are sentence case |
| Gradient primary button with a magenta glow (`--shadow-fab`) and a 1.03 hover scale | Solid `#820076`, darker `#5c0055` on hover, 0.98 press |
| 4px gradient bar on cards, gradient table header | Hairline borders; plum text with an underline on the Support.Monster column |
| Radial magenta washes behind the hero, `--grad-splash` closing band | Plain mist background; solid brand ink `#2e0129` band |
| Teal dots on trust labels, gradient avatar in the chat mock | One grey line of text; a line icon on WhatsApp's own header green |
| Mixed rate formats ($0.015, $0.0473) | Four decimals everywhere, tabular figures |

Shadows are neutral (`0 1px 2px` and `0 8px 24px` at 5–8% slate) and every transition uses `cubic-bezier(0.22, 1, 0.36, 1)` at 160ms. The WhatsApp thread in the hero is the one place with rich colour.

## Components

| Component | Site pattern | In this build |
|---|---|---|
| Primary button | `.wm-btn-primary` / `.btn-primary`: gradient pill, 17px/700, `--shadow-fab` | `.btn.btn-primary` |
| Secondary button | White pill with a `--border-strong` outline | `.btn.btn-secondary` (WhatsApp icon in green for the demo button) |
| Highlight card | `.cmp-hl`: white, 16px radius, 4px gradient bar on top | `.plan`, `.option`: white, 16px radius, hairline border, no top bar |
| Comparison table | `.cmp-table`: grey header, Support.Monster column with a gradient header and a soft magenta body | `table` with `.us` cells (plum header text with a 2px underline, 5% plum body tint), inside a scrolling `.table-wrap` |
| FAQ | `<details>`/`<summary>` with a rotating chevron and a bottom border | Same, with `data-faq` for tracking |
| Closing band | `.wm-close`: `--grad-splash`, centred white text | `.close`: solid brand ink `#2e0129`, centred white text |
| Footer | Brand column plus four link columns on `--surface-2`, uppercase 11px column titles | Same structure, sentence-case 14px column titles, linking back to support.monster |
| Trust row | Small grey labels: "Official WhatsApp Business API", "Meta Business Partner" | Meta Business Partner badge plus one line of grey text |

## Layout

- **Container:** 1240px max width with 24px gutters (20px under 640px). Every section shares the 1240px left edge; long text blocks cap their own width (steps and FAQ 820px, pricing 960px).
- **Section rhythm:** 96px vertical padding on desktop and 56px on mobile, alternating mist and white backgrounds.
- **Breakpoints:** 1100px (navigation switches to the menu button, footer goes to two columns), 900px (grids stack) and 640px (mobile spacing, full-width buttons).

## Voice

These rules come from the live copy:

- Plain, specific sentences: "We handle the WhatsApp Business API application, verification, and configuration."
- The engineering team is the hero: "run on your support by our engineers".
- Numbers and names over adjectives: "$50 a month", "Salesforce, Zendesk, Zoho…".
- The primary call to action is "Book a deployment review", or "Book a Call" in the navigation.

## How this build meets the brief's technical bar

- **Landmarks:** `header`, `nav` (main and breadcrumb), `main`, one `section` per topic with `aria-labelledby`, and `footer`.
- **Headings:** one H1, an H2 for each section, and H3s for cards, steps and FAQ questions.
- **Zero CLS:**
  - Every image has width and height.
  - The chat mock uses fixed sizes.
  - Fonts are self-hosted with fallback metrics.
  - Calendly and GTM load only after a click or after the page loads.
