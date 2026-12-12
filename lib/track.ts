// Client-side analytics helpers. Every event carries the same context block so GA4 reports
// can be cut by page, market, chosen solution/integration and first/last touch attribution.
// No personal data (name, phone, email) is ever pushed.

type Touch = {
  source: string;
  medium: string;
  campaign: string;
  term: string;
  content: string;
  gclid: string;
  referrer: string;
  landing_page: string;
};

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const FIRST_KEY = "sm_first_touch";
const LAST_KEY = "sm_last_touch";
const PICK_KEY = "sm_selection";

const SEARCH_ENGINES: Record<string, string> = {
  "google.": "google",
  "bing.": "bing",
  "duckduckgo.": "duckduckgo",
  "yahoo.": "yahoo",
  "yandex.": "yandex",
  "baidu.": "baidu",
  "ecosia.": "ecosia",
};

const AI_ASSISTANTS: Record<string, string> = {
  "chatgpt.com": "chatgpt",
  "openai.com": "chatgpt",
  "perplexity.ai": "perplexity",
  "gemini.google.com": "gemini",
  "copilot.microsoft.com": "copilot",
  "claude.ai": "claude",
};

// Works out where this visit came from: UTMs win, then search/AI/referral, then direct.
export function classifyTouch(href: string, referrer: string): Touch {
  const url = new URL(href);
  const p = url.searchParams;
  const base = {
    term: p.get("utm_term") ?? "",
    content: p.get("utm_content") ?? "",
    gclid: p.get("gclid") ?? "",
    referrer,
    landing_page: url.pathname,
  };
  if (p.get("utm_source")) {
    return { ...base, source: p.get("utm_source")!, medium: p.get("utm_medium") ?? "(not set)", campaign: p.get("utm_campaign") ?? "(not set)" };
  }
  if (base.gclid) return { ...base, source: "google", medium: "cpc", campaign: "(gclid)" };

  let host = "";
  try {
    host = referrer ? new URL(referrer).hostname : "";
  } catch {}
  if (!host || host === url.hostname) return { ...base, source: "(direct)", medium: "(none)", campaign: "(not set)" };

  // AI assistants first: gemini.google.com would otherwise match "google."
  const ai = Object.entries(AI_ASSISTANTS).find(([d]) => host.endsWith(d));
  if (ai) return { ...base, source: ai[1], medium: "ai_referral", campaign: "(not set)" };
  const se = Object.entries(SEARCH_ENGINES).find(([d]) => host.includes(d));
  if (se) return { ...base, source: se[1], medium: "organic", campaign: "(organic)" };
  return { ...base, source: host, medium: "referral", campaign: "(not set)" };
}

function read(store: Storage, key: string) {
  try {
    return JSON.parse(store.getItem(key) ?? "null");
  } catch {
    return null;
  }
}

function write(store: Storage, key: string, value: unknown) {
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {}
}

// Call once per page load. First touch is kept for 90 days, last touch for the session.
export function initAttribution() {
  const touch = classifyTouch(location.href, document.referrer);
  const first = read(localStorage, FIRST_KEY);
  if (!first || Date.now() - first.ts > 90 * 864e5) write(localStorage, FIRST_KEY, { ...touch, ts: Date.now() });
  // A new campaign or search click mid-session replaces last touch; internal/direct reloads don't.
  if (touch.medium !== "(none)" || !read(sessionStorage, LAST_KEY)) write(sessionStorage, LAST_KEY, touch);
}

export function setSelection(sel: { solution?: string; integration?: string }) {
  write(sessionStorage, PICK_KEY, { ...getSelection(), ...sel });
}

export function getSelection(): { solution: string; integration: string } {
  return { solution: "not_selected", integration: "not_selected", ...read(sessionStorage, PICK_KEY) };
}

export function attributionParams() {
  const first: Touch | null = read(localStorage, FIRST_KEY);
  const last: Touch | null = read(sessionStorage, LAST_KEY);
  return {
    first_source: first?.source ?? "(unknown)",
    first_medium: first?.medium ?? "(unknown)",
    first_campaign: first?.campaign ?? "(unknown)",
    first_landing_page: first?.landing_page ?? "(unknown)",
    last_source: last?.source ?? "(unknown)",
    last_medium: last?.medium ?? "(unknown)",
    last_campaign: last?.campaign ?? "(unknown)",
    last_term: last?.term ?? "",
    last_content: last?.content ?? "",
    gclid: last?.gclid || first?.gclid || "",
  };
}

// UTM parameters to hand to Calendly so bookings in Calendly also carry the source.
export function calendlyUtm(): Record<string, string> {
  const last: Touch | null = read(sessionStorage, LAST_KEY);
  const utm = {
    utm_source: last?.source ?? "(direct)",
    utm_medium: last?.medium ?? "(none)",
    utm_campaign: last?.campaign ?? "(not set)",
    utm_term: last?.term ?? "",
    utm_content: location.pathname,
  };
  // Calendly stores these verbatim, so drop GA-style placeholders like "(not set)".
  return Object.fromEntries(Object.entries(utm).filter(([, v]) => v && !v.startsWith("(")));
}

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
    ...attributionParams(),
    ...params,
  });
}
