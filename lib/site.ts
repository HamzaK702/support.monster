// Where this build is served. Canonical, OG, JSON-LD and sitemap all read from here.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://supportmonster.vercel.app").replace(/\/$/, "");

export const PAGE_PATH = "/whatsapp-business-api/pakistan";
export const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

// Support.Monster's own booking link and live demo number, as used on support.monster today.
export const CALENDLY_URL = process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/maayr";
export const WHATSAPP_DEMO_NUMBER = "15558419387";

export const PROD = "https://support.monster";

// Meta's Pakistan rates in USD, read from business.whatsapp.com/products/platform-pricing on this date.
export const META_RATES_CHECKED = "12 December 2026";
export const META_RATES_PK = {
  marketing: 0.0473,
  utility: 0.015,
  authentication: 0.015,
  authenticationInternational: 0.075,
};

// Values the deployment-review picker offers. They feed the dataLayer and the callback form.
export const SOLUTIONS = [
  { value: "whatsapp_ai_support", label: "AI support on WhatsApp" },
  { value: "whatsapp_calling_voice", label: "WhatsApp calling and voice notes" },
  { value: "order_and_status_updates", label: "Order, payment and status updates" },
  { value: "migrate_existing_number", label: "Move an existing WhatsApp number" },
] as const;

export const INTEGRATIONS = [
  { value: "salesforce", label: "Salesforce" },
  { value: "zendesk", label: "Zendesk" },
  { value: "zoho", label: "Zoho" },
  { value: "hubspot", label: "HubSpot" },
  { value: "freshdesk", label: "Freshdesk" },
  { value: "genesys", label: "Genesys" },
  { value: "dynamics_365", label: "Microsoft Dynamics 365" },
  { value: "shopify", label: "Shopify" },
  { value: "own_database", label: "Own database (AWS, BigQuery, SQL)" },
  { value: "none_yet", label: "Nothing yet" },
] as const;
