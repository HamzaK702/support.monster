import type { Metadata } from "next";
import Image from "next/image";
import CallbackForm from "@/components/CallbackForm";
import DeploymentPicker from "@/components/DeploymentPicker";
import { CALENDLY_URL, META_RATES_CHECKED, META_RATES_PK as R, PAGE_PATH, PAGE_URL, PROD, WHATSAPP_DEMO_NUMBER } from "@/lib/site";

const TITLE = "WhatsApp Business API Pakistan & AI Support | Support.Monster";
const DESCRIPTION =
  "Official WhatsApp Business API in Pakistan, set up for you, plus an AI agent that answers in Urdu and English and hands off to your team. Book a 30-min review.";
const UPDATED = "2026-12-12";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_PATH },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" } },
  openGraph: {
    type: "website",
    url: PAGE_PATH,
    siteName: "Support.Monster",
    locale: "en_PK",
    title: "WhatsApp Business API in Pakistan, with an AI support agent",
    description: DESCRIPTION,
    images: [{ url: "/brand/og-banner.png", width: 1200, height: 630, alt: "Support.Monster by Bykea: cutting-edge AI, run on your support by our engineers" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/brand/og-banner.png"] },
};

const wa = (text: string) => `https://wa.me/${WHATSAPP_DEMO_NUMBER}?text=${encodeURIComponent(text)}`;
const DEMO_LINK = wa("Hi! I'd like to try the AI agent.");
const CHAT_LINK = wa("Hi, I have a question about the WhatsApp Business API in Pakistan.");
const usd = (n: number) => `$${n.toFixed(4).replace(/0+$/, "").replace(/\.$/, "")}`;

// One source for the visible FAQ and the FAQPage schema, so they can't drift apart.
const FAQS: [string, string][] = [
  [
    "Is the WhatsApp Business API available in Pakistan?",
    "Yes. Businesses in Pakistan can use the official WhatsApp Business API through a Meta partner such as Support.Monster. Messages to +92 numbers are charged at Meta's Pakistan rates.",
  ],
  [
    "How much does the WhatsApp Business API cost in Pakistan?",
    `Meta charges per delivered message. For Pakistan that is ${usd(R.marketing)} for marketing, ${usd(R.utility)} for utility and ${usd(R.authentication)} for authentication messages (Meta's rate card, checked ${META_RATES_CHECKED}). Replies inside the 24-hour customer service window are free. Support.Monster's Standard plan is $50 a month, or $40 a month billed annually, plus $100 one-time onboarding, and Meta's charges are passed through with no markup.`,
  ],
  [
    "Can I keep my existing WhatsApp number?",
    "Yes. We handle the WhatsApp Business API application, verification and setup, and can set the solution up on your existing WhatsApp Business number, so customers keep the number they already know.",
  ],
  [
    "Can the AI agent understand Urdu voice notes?",
    "Yes. Messages and voice notes are transcribed, translated and answered in the customer's own language, whether that is Urdu, Roman Urdu or English.",
  ],
  [
    "What happens when the AI can't answer?",
    "Every conversation supports human-in-the-loop handoff. Your agents can step in mid-chat whenever it matters, and the customer doesn't start over or lose context.",
  ],
  [
    "Which CRMs and databases does it connect to?",
    "Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys and Microsoft Dynamics 365, plus most databases including AWS and BigQuery. If you use something else, we confirm compatibility on the deployment review.",
  ],
  [
    "Who pays for the AI model?",
    "You choose the model, such as Claude, ChatGPT, Gemini, Grok or DeepSeek, and the provider bills you for usage directly. We manage token costs, performance and optimisation so your AI spend stays efficient.",
  ],
  [
    "How long does setup take?",
    "Most businesses are live within a couple of weeks. The timeline depends on Meta's business verification and how many systems we connect.",
  ],
  [
    "What is the difference between the WhatsApp Business app and the API?",
    "The WhatsApp Business app is free and runs on a phone, which suits a business owner or a small team. The API connects your number to software, so many agents and an AI agent can share it and every conversation can sync with your CRM. Meta charges the API per message.",
  ],
  [
    "Is Support.Monster a Meta Business Partner?",
    "Yes. Support.Monster is a Meta Business Partner and sets up the official WhatsApp Business API for its customers as part of onboarding.",
  ],
];

const ORG_ID = `${PROD}/#organization`;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "Support.Monster",
      alternateName: "Support.Monster by Bykea",
      url: `${PROD}/`,
      logo: `${PROD}/images/brand/logo-stacked.png`,
      description: "Engineers who run your customer support on AI, across WhatsApp, social chat, voice and video.",
      parentOrganization: { "@type": "Organization", name: "Bykea", url: "https://www.bykea.com/" },
      knowsAbout: ["WhatsApp Business API", "AI customer support", "Conversational AI", "CRM integration"],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-PK",
      dateModified: UPDATED,
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
      about: { "@id": `${PAGE_URL}#service` },
      publisher: { "@id": ORG_ID },
    },
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "WhatsApp Business API with an AI support agent, Pakistan",
      serviceType: "WhatsApp Business API setup and AI customer support",
      description:
        "Official WhatsApp Business API access for businesses in Pakistan, with an AI agent that answers in Urdu, Roman Urdu and English, connects to your CRM and hands off to human agents. Set up and maintained by Support.Monster engineers.",
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Pakistan", identifier: "PK" },
      availableLanguage: ["en", "ur"],
      url: PAGE_URL,
      offers: [
        {
          "@type": "Offer",
          name: "Standard",
          url: `${PROD}/pricing`,
          price: "50.00",
          priceCurrency: "USD",
          priceSpecification: { "@type": "UnitPriceSpecification", price: "50.00", priceCurrency: "USD", unitCode: "MON" },
          description: "25,000 messages a month, 5 team members, 2 workspaces, all channels. $100 one-time onboarding. Meta message charges passed through with no markup.",
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${PROD}/` },
        { "@type": "ListItem", position: 2, name: "WhatsApp Business API Pakistan", item: PAGE_URL },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${PAGE_URL}#faq`,
      mainEntity: FAQS.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ],
};

function WaIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9c-1.1-.5-2.3-1.7-2.8-2.8l.9-1-1-2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function BookButton({ location, children = "Book a 30-minute deployment review" }: { location: string; children?: React.ReactNode }) {
  return (
    <a className="btn btn-primary" href={CALENDLY_URL} data-cta="book" data-cta-location={location} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main id="main" data-page-category="whatsapp_api_country" data-market="PK">
        {/* ---------- hero ---------- */}
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb">
              <ol>
                <li>
                  <a href={`${PROD}/`}>Home</a>
                </li>
                <li aria-current="page">WhatsApp Business API Pakistan</li>
              </ol>
            </nav>
            <div className="hero-grid">
              <div>
                <span className="eyebrow">WhatsApp Business API · Pakistan</span>
                <h1 id="hero-title">
                  WhatsApp Business API in Pakistan, with an AI support agent <span className="grad">run by our engineers</span>
                </h1>
                <p className="lead">
                  We get your business onto the official WhatsApp Business API, then put an AI agent on it that answers customers in Urdu, Roman Urdu
                  and English, reads your CRM, and hands the hard conversations to your team.
                </p>
                <div className="cta-row">
                  <BookButton location="hero" />
                  <a className="btn btn-wa" href={DEMO_LINK} data-cta="demo" data-cta-location="hero" target="_blank" rel="noopener">
                    <WaIcon />
                    Try the live AI agent
                  </a>
                </div>
                <p className="cta-note">
                  Prefer a call?{" "}
                  <a className="text-link" href="#get-started" data-cta="callback_link" data-cta-location="hero">
                    Request a phone callback
                  </a>
                </p>
                <ul className="trust" aria-label="Why teams trust Support.Monster">
                  <li className="meta-badge">
                    <Image src="/brand/meta-partner-logo.webp" alt="Meta Business Partner" width={106} height={36} />
                  </li>
                  <li>Official WhatsApp Business API</li>
                  <li>No markup on Meta charges</li>
                  <li>Built inside Bykea</li>
                </ul>
              </div>

              <figure className="chat" aria-label="Example: the AI agent answering an Urdu voice note on WhatsApp">
                <div className="chat-top">
                  <span className="chat-avatar" aria-hidden="true">
                    YB
                  </span>
                  <span>
                    <b>Your Brand</b>
                    <small>AI agent · usually replies instantly</small>
                  </span>
                </div>
                <div className="chat-body">
                  <p className="bubble in">
                    <span className="voice">
                      <span aria-hidden="true">▶</span>
                      <span className="voice-bar" aria-hidden="true" />
                      <span>0:14</span>
                    </span>
                    <span className="transcript" lang="ur-Latn">
                      “Mera order abhi tak nahi aaya, kab tak aayega?”
                    </span>
                    <small>Voice note, transcribed from Urdu</small>
                  </p>
                  <p className="bubble out" lang="ur-Latn">
                    Aapka order #48213 Lahore hub se nikal chuka hai aur kal shaam tak pohanch jayega. Tracking link bhej doon?
                    <small lang="en">AI agent · checked the order in your CRM</small>
                  </p>
                  <p className="bubble in" lang="ur-Latn">
                    Haan, aur rider ka number bhi chahiye
                  </p>
                  <p className="chip">Handed to a human agent, with the full conversation</p>
                </div>
              </figure>
            </div>
          </div>
        </section>

        {/* ---------- definition ---------- */}
        <section className="section section-white" id="what-is" aria-labelledby="what-is-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">The short answer</span>
              <h2 id="what-is-title">What is the WhatsApp Business API?</h2>
            </div>
            <div className="answer">
              <div className="answer-card">
                <p>
                  <strong>The WhatsApp Business API</strong>, which Meta calls the WhatsApp Business Platform, is the version of WhatsApp built for
                  companies that talk to customers at scale. Instead of one phone running the WhatsApp Business app, your number connects to
                  software: many agents can share it, an AI agent can reply, and every conversation can sync with your CRM.
                </p>
                <p>
                  In Pakistan you get access through a Meta partner such as Support.Monster. <strong>Meta charges per delivered message</strong>,
                  with replies inside the 24-hour customer service window free, and the partner charges for the software and the setup.
                </p>
              </div>
              <dl className="def-list">
                <div>
                  <dt>WhatsApp Business app</dt>
                  <dd>Meta&apos;s free app for small businesses, run from a phone.</dd>
                </div>
                <div>
                  <dt>WhatsApp Business API (Business Platform)</dt>
                  <dd>Meta&apos;s interface for companies. You use it through a partner or your own developers.</dd>
                </div>
                <div>
                  <dt>24-hour customer service window</dt>
                  <dd>Opens each time a customer messages you. Your replies inside it are service messages, which Meta doesn&apos;t charge for.</dd>
                </div>
                <div>
                  <dt>Message template</dt>
                  <dd>A message Meta approves in advance, such as an order update or a one-time password, that you can send outside the window.</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* ---------- comparison ---------- */}
        <section className="section" id="compare" aria-labelledby="compare-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Compare your options</span>
              <h2 id="compare-title">WhatsApp Business app vs API vs Support.Monster</h2>
              <p>Three ways a business in Pakistan can run customer support on WhatsApp, side by side.</p>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col">WhatsApp Business app</th>
                    <th scope="col">API through a self-serve provider</th>
                    <th scope="col" className="us">
                      Support.Monster
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Who runs it", "You, from a phone", "Your team, in the provider's dashboard", "Our engineers, alongside your team"],
                    ["Agents on one number", "A few people on linked devices", "Many agents in a shared inbox", "Many agents, plus an AI agent"],
                    ["AI replies", "Greeting, away messages and quick replies", "Chatbot builder; AI often a paid add-on", "AI agent on the model you choose, tuned for you"],
                    ["Urdu voice notes", "Someone listens to each one", "Depends on the provider", "Transcribed, translated and answered"],
                    ["CRM and database", "None", "Some native integrations, others through Zapier", "Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys, Dynamics 365 or your own database"],
                    ["Meta message charges", "None", "Meta's rates, billed by the provider", "Meta's rates with no markup"],
                    ["Setup", "Download and go", "You handle verification and setup", "We handle verification and setup"],
                    ["Price", "Free", "Subscription plus Meta charges", "From $50 a month plus Meta charges"],
                  ].map(([row, app, api, us]) => (
                    <tr key={row}>
                      <th scope="row">{row}</th>
                      <td>{app}</td>
                      <td>{api}</td>
                      <td className="us">{us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------- pricing ---------- */}
        <section className="section section-white" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Pricing in Pakistan</span>
              <h2 id="pricing-title">What the WhatsApp Business API costs in Pakistan</h2>
              <p>
                Two things make up the bill: Meta&apos;s charge per delivered message, which is the same whichever partner you choose, and the platform
                you run it on.
              </p>
            </div>
            <div className="pricing-grid">
              <div>
                <h3>Meta&apos;s message rates for Pakistan</h3>
                <div className="table-wrap" style={{ marginTop: 16 }}>
                  <table className="rates">
                    <caption>
                      Rates for messages delivered to +92 numbers, in USD, from Meta&apos;s rate card on business.whatsapp.com, checked {META_RATES_CHECKED}.
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Message type</th>
                        <th scope="col">Used for</th>
                        <th scope="col">Meta&apos;s rate</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Marketing</th>
                        <td>Offers, launches, re-engagement</td>
                        <td className="num">{usd(R.marketing)}</td>
                      </tr>
                      <tr>
                        <th scope="row">Utility</th>
                        <td>Order, payment and delivery updates</td>
                        <td className="num">{usd(R.utility)}</td>
                      </tr>
                      <tr>
                        <th scope="row">Authentication</th>
                        <td>One-time passwords</td>
                        <td className="num">{usd(R.authentication)}</td>
                      </tr>
                      <tr>
                        <th scope="row">Authentication, international</th>
                        <td>One-time passwords from businesses based outside Pakistan</td>
                        <td className="num">{usd(R.authenticationInternational)}</td>
                      </tr>
                      <tr>
                        <th scope="row">Service</th>
                        <td>Your replies inside the 24-hour window</td>
                        <td className="num">Free</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="muted" style={{ marginTop: 16 }}>
                  Utility messages sent inside an open service window are also free, and every message is free for 72 hours after a customer reaches you
                  from a click-to-WhatsApp ad. Example: 10,000 order updates a month cost about $150 in Meta charges (10,000 × {usd(R.utility)}).
                </p>
              </div>
              <div className="grid-2">
                <div className="card">
                  <span className="tag">Standard</span>
                  <h3>Everything to run AI support on WhatsApp</h3>
                  <span className="price">
                    $50 <small>/ month</small>
                  </span>
                  <p>$40 a month billed annually, plus $100 one-time onboarding.</p>
                  <ul className="ticks">
                    <li>25,000 messages a month</li>
                    <li>5 team members, 2 workspaces</li>
                    <li>All channels, unlimited chatbots and knowledge sources</li>
                    <li>WhatsApp number setup included in onboarding</li>
                  </ul>
                </div>
                <div className="card">
                  <span className="tag">Managed service</span>
                  <h3>Let our team run it for you</h3>
                  <span className="price">
                    from $450 <small>/ month</small>
                  </span>
                  <p>Optional, on top of any plan.</p>
                  <ul className="ticks">
                    <li>We build and tune your chatbots</li>
                    <li>We run your broadcasts and cost reviews</li>
                    <li>Monthly performance reporting</li>
                    <li>Growth ($1,040) and Business ($1,875) tiers</li>
                  </ul>
                </div>
                <p className="muted" style={{ gridColumn: "1 / -1" }}>
                  Prices in USD from{" "}
                  <a href={`${PROD}/pricing`} data-cta="pricing_link" data-cta-location="pricing">
                    support.monster/pricing
                  </a>
                  . Meta&apos;s charges are passed through with no markup.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- how it works / E-E-A-T ---------- */}
        <section className="section" id="how-it-works" aria-labelledby="how-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">How it works</span>
              <h2 id="how-title">How the AI agent runs your WhatsApp support</h2>
              <p>Every message takes the same path, and your team can step in at any point.</p>
            </div>
            <ol className="flow" aria-label="How a WhatsApp message flows through Support.Monster">
              <li>
                <b>Customer</b>Messages, sends a voice note or calls your +92 number on WhatsApp
              </li>
              <li>
                <b>WhatsApp Business API</b>Meta delivers it to your Support.Monster workspace
              </li>
              <li>
                <b>AI agent</b>The model you chose reads it, in Urdu, Roman Urdu or English
              </li>
              <li>
                <b>Your CRM and database</b>The agent looks up orders, accounts and tickets, and writes back
              </li>
              <li>
                <b>Your team</b>Takes over any conversation, with the full history
              </li>
            </ol>
            <div className="grid-3">
              <article className="card">
                <h3>Engineers, not a do-it-yourself builder</h3>
                <p>
                  Full-time or fractional engineers integrate the API, train the agent on your knowledge sources and keep tuning it as your products and
                  policies change.
                </p>
              </article>
              <article className="card">
                <h3>Built on your CRM and database</h3>
                <p>
                  We connect Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys, Microsoft Dynamics 365, AWS and BigQuery, so the agent answers from
                  live data such as order status, balances and bookings.
                </p>
              </article>
              <article className="card">
                <h3>You pay the AI provider directly</h3>
                <p>
                  Choose Claude, ChatGPT, Gemini, Grok, DeepSeek or another model. The provider bills you for usage, and we manage token costs and
                  performance so the spend stays efficient.
                </p>
              </article>
              <article className="card">
                <h3>A human is always one step away</h3>
                <p>Your agents can take over any chat mid-conversation. The customer doesn&apos;t repeat themselves, because the context comes with it.</p>
              </article>
              <article className="card">
                <h3>Urdu voice notes, answered</h3>
                <p>
                  Voice notes and messages are transcribed, translated and answered in the customer&apos;s own language, so a voice note in Urdu gets an
                  answer in Urdu.
                </p>
              </article>
              <article className="card">
                <h3>Official API, from a Meta Business Partner</h3>
                <p>
                  We handle Meta&apos;s business verification and number setup, and can run on your existing WhatsApp Business number so customers keep the
                  one they know.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ---------- setup steps ---------- */}
        <section className="section section-white" id="setup" aria-labelledby="setup-title">
          <div className="wrap narrow">
            <div className="section-head">
              <span className="kicker">Getting started</span>
              <h2 id="setup-title">How to get the WhatsApp Business API in Pakistan, in 5 steps</h2>
            </div>
            <ol className="steps">
              <li>
                <div>
                  <h3>Book a 30-minute deployment review</h3>
                  <p>We map your support volume, languages, systems and the conversations worth automating first.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Verify your business with Meta</h3>
                  <p>You need your registered business name, website and a document that proves the business exists. We prepare the submission.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Choose your number</h3>
                  <p>Use a new +92 number, or keep the WhatsApp Business number your customers already know.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Connect the AI agent to your systems</h3>
                  <p>Our engineers load your knowledge sources, connect your CRM and set the rules for when a human takes over.</p>
                </div>
              </li>
              <li>
                <div>
                  <h3>Go live and keep tuning</h3>
                  <p>Most businesses are live within a couple of weeks. After launch we review conversations and costs, and keep improving the answers.</p>
                </div>
              </li>
            </ol>
          </div>
        </section>

        {/* ---------- proof ---------- */}
        <section className="section section-soft" aria-labelledby="proof-title">
          <div className="wrap narrow proof">
            <div>
              <span className="kicker" id="proof-title">
                Built in Pakistan
              </span>
              <blockquote>Built and proven inside Bykea, a marketplace handling millions of customer conversations a month.</blockquote>
            </div>
            <div>
              <p>
                Support.Monster comes from Bykea, the Pakistani ride-hailing, delivery and payments app. We run AI support for teams in{" "}
                <a href={`${PROD}/financial-services`}>financial services</a>, <a href={`${PROD}/healthcare`}>healthcare</a>,{" "}
                <a href={`${PROD}/retail`}>retail</a> and <a href={`${PROD}/travel`}>travel</a>.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- conversion ---------- */}
        <section className="section" id="get-started" aria-labelledby="start-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker">Get started</span>
              <h2 id="start-title">Start with a 30-minute deployment review</h2>
              <p>Tell us what the agent should handle and what it connects to, and an engineer will come prepared.</p>
            </div>
            <DeploymentPicker />
            <div className="convert">
              <div className="card featured">
                <span className="tag">Recommended</span>
                <h3>Book a 30-minute deployment review</h3>
                <p>Pick a time that suits you. An engineer walks through your setup, volumes and integrations, and how a rollout would work.</p>
                <BookButton location="get_started">Book a review</BookButton>
              </div>
              <div className="card">
                <h3>Request a phone callback</h3>
                <p>Leave your number and the team will call you back.</p>
                <CallbackForm />
              </div>
              <div className="card">
                <h3>Try the live AI agent</h3>
                <p>Message the agent on WhatsApp now and see how it answers, voice notes included.</p>
                <a className="btn btn-wa" href={DEMO_LINK} data-cta="demo" data-cta-location="get_started" target="_blank" rel="noopener">
                  <WaIcon />
                  Open WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="section section-white" id="faq" aria-labelledby="faq-title">
          <div className="wrap narrow">
            <div className="section-head">
              <span className="kicker">FAQ</span>
              <h2 id="faq-title">WhatsApp Business API in Pakistan: questions and answers</h2>
            </div>
            <div className="faq">
              {FAQS.map(([q, a]) => (
                <details key={q} data-faq={q}>
                  <summary>
                    <h3>{q}</h3>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <p className="muted" style={{ marginTop: 24 }}>
              Updated <time dateTime={UPDATED}>12 December 2026</time>.
            </p>
          </div>
        </section>

        {/* ---------- closing ---------- */}
        <section className="close" aria-labelledby="close-title">
          <div className="wrap">
            <h2 id="close-title">Your customers in Pakistan already message you on WhatsApp</h2>
            <p>Let an AI agent answer them in their language, with your team one tap away.</p>
            <div className="cta-row">
              <BookButton location="closing" />
              <a className="btn btn-ghost" href={DEMO_LINK} data-cta="demo" data-cta-location="closing" target="_blank" rel="noopener">
                Try the live AI agent
              </a>
            </div>
          </div>
        </section>
      </main>

      <a className="wa-float" href={CHAT_LINK} data-cta="chat" data-cta-location="floating_button" target="_blank" rel="noopener" aria-label="Chat with Support.Monster on WhatsApp">
        <WaIcon />
      </a>
    </>
  );
}
