import type { Metadata } from "next";
import Image from "next/image";
import AppVsApi from "@/components/AppVsApi";
import CallbackForm from "@/components/CallbackForm";
import DeploymentPicker from "@/components/DeploymentPicker";
import { Icon, type IconName } from "@/components/Icons";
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
const usd = (n: number) => `$${n.toFixed(4)}`;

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
    "Yes. We handle the WhatsApp Business API application, verification and setup, and can move your existing WhatsApp Business number onto the API, so customers keep the number they already know.",
  ],
  [
    "Can the AI agent understand Urdu voice notes?",
    "Yes. Messages and voice notes are transcribed, translated and answered in the customer's own language, whether that is Urdu, Roman Urdu or English.",
  ],
  [
    "What happens when the AI can't answer?",
    "It hands the chat to a person. Every conversation supports human-in-the-loop handoff, so your agents can step in mid-chat with the full history and the customer doesn't have to repeat anything.",
  ],
  [
    "Which CRMs and databases does it connect to?",
    "Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys and Microsoft Dynamics 365, plus Shopify and most databases including AWS and BigQuery. If you use something else, we confirm compatibility on the deployment review.",
  ],
  [
    "Who pays for the AI model?",
    "You choose the model, such as Claude, ChatGPT, Gemini, Grok or DeepSeek, and the provider bills you for usage directly. Our engineers manage token usage and performance to keep that bill down.",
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

const WaIcon = () => <Icon name="whatsapp" size={18} />;

// Bar heights for the voice-note waveform in the hero thread.
const WAVE = [6, 10, 14, 8, 12, 16, 11, 7, 13, 15, 9, 12, 6, 10, 14, 8, 11, 6, 9, 12, 7, 5];

function BookButton({ location, children = "Book a 30-minute deployment review" }: { location: string; children?: React.ReactNode }) {
  return (
    <a className="btn btn-primary" href={CALENDLY_URL} data-cta="book" data-cta-location={location} target="_blank" rel="noopener">
      {children}
    </a>
  );
}

const POINTS: [IconName, string, string][] = [
  [
    "wrench",
    "Engineers, not a do-it-yourself builder",
    "Full-time or fractional engineers integrate the API, train the agent on your knowledge sources and keep tuning it as your products change",
  ],
  [
    "plug",
    "Built on your CRM and database",
    "Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys, Dynamics 365, Shopify, AWS or BigQuery, so answers come from live order, account and booking data",
  ],
  [
    "receipt",
    "You pay the AI provider directly",
    "Choose Claude, ChatGPT, Gemini, Grok, DeepSeek or another model; the provider bills you for usage and we keep token costs down",
  ],
  ["headset", "Your team can take over any chat", "Agents step in mid-conversation with the full history, so the customer never has to repeat themselves"],
  ["mic", "Urdu voice notes, answered", "Voice notes and messages are transcribed, translated and answered in the customer's own language"],
  [
    "shield",
    "Official API, from a Meta Business Partner",
    "We handle Meta's business verification and number setup, and can keep the WhatsApp Business number your customers already know",
  ],
];

const FLOW: [IconName, string, string][] = [
  ["phone", "Customer", "Messages, sends a voice note or calls your +92 number"],
  ["whatsapp", "WhatsApp Business API", "Meta delivers it to your Support.Monster workspace"],
  ["bot", "AI agent", "Reads it in Urdu, Roman Urdu or English"],
  ["database", "Your CRM and database", "Looks up orders, accounts and tickets, and writes back"],
  ["headset", "Your team", "Takes over any chat, with the full history"],
];

const STEPS: [string, string][] = [
  ["Book a 30-minute deployment review", "We map your support volume, languages, systems and the conversations worth automating first"],
  ["Verify your business with Meta", "You need your registered business name, website and a document that proves the business exists, and we prepare the submission"],
  ["Choose your number", "Use a new +92 number, or keep the WhatsApp Business number your customers already know"],
  ["Connect the AI agent to your systems", "Our engineers load your knowledge sources, connect your CRM and set the rules for when a person takes over"],
  ["Go live and keep tuning", "Most businesses are live within a couple of weeks, and after launch we keep reviewing conversations and costs"],
];

const COMPARE: [string, string, string, string][] = [
  ["Who runs it", "You, from a phone", "Your team, in the provider's dashboard", "Our engineers, alongside your team"],
  ["Agents on one number", "A few people on linked devices", "Many agents in a shared inbox", "Many agents, plus an AI agent"],
  ["AI replies", "Greeting, away messages and quick replies", "Chatbot builder; AI often a paid add-on", "AI agent on the model you choose, tuned for you"],
  ["Urdu voice notes", "Someone listens to each one", "Depends on the provider", "Transcribed, translated and answered"],
  ["CRM and database", "None", "Some native integrations, others through Zapier", "Salesforce, Zendesk, Zoho, HubSpot, Freshdesk, Genesys, Dynamics 365, Shopify or your own database"],
  ["Meta message charges", "None", "Meta's rates, billed by the provider", "Meta's rates with no markup"],
  ["Setup", "Download and go", "You handle verification and setup", "We handle verification and setup"],
  ["Price", "Free", "Subscription plus Meta charges", "From $50 a month plus Meta charges"],
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <main id="main" data-page-category="whatsapp_api_country" data-market="PK">
        <article aria-labelledby="hero-title">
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
                  <h1 id="hero-title">
                    WhatsApp Business API in Pakistan, with an AI support agent <span className="accent">run by our engineers</span>
                  </h1>
                  <p className="lead">
                    We get your business onto the official WhatsApp Business API, then put an AI agent on it that answers customers in Urdu, Roman Urdu
                    and English, reads your CRM, and hands the hard conversations to your team
                  </p>
                  <div className="cta-row">
                    <BookButton location="hero" />
                    <a className="btn btn-secondary" href={DEMO_LINK} data-cta="demo" data-cta-location="hero" target="_blank" rel="noopener">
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
                  <div className="trust">
                    <Image src="/brand/meta-partner-logo.webp" alt="Meta Business Partner" width={106} height={36} />
                    <p>Official WhatsApp Business API, with no markup on Meta&apos;s message charges</p>
                  </div>
                </div>

                <figure className="chat" aria-label="Example: the AI agent answering an Urdu voice note on WhatsApp">
                  <div className="chat-top">
                    <span className="chat-avatar" aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" />
                        <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
                      </svg>
                    </span>
                    <span>
                      <b>Order support</b>
                      <small>Business account</small>
                    </span>
                  </div>
                  <div className="chat-body">
                    <div className="bubble in">
                      <span className="voice">
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 4.5v15l13-7.5z" fill="currentColor" />
                        </svg>
                        <span className="wave" aria-hidden="true">
                          {WAVE.map((h, i) => (
                            <i key={i} style={{ height: h }} />
                          ))}
                        </span>
                        <span className="time">0:14</span>
                      </span>
                      <span className="transcript" lang="ur-Latn">
                        “Mera order abhi tak nahi aaya, kab tak aayega?”
                      </span>
                      <small>Voice note, transcribed from Urdu</small>
                    </div>
                    <p className="bubble out" lang="ur-Latn">
                      Aapka order #48213 Lahore hub se nikal chuka hai aur kal shaam tak pohanch jayega. Tracking link bhej doon?
                      <small lang="en">AI agent, after checking the order in your CRM</small>
                    </p>
                    <p className="bubble in" lang="ur-Latn">
                      Haan, aur rider ka number bhi chahiye
                    </p>
                    <p className="system">Handed to Ayesha on your team, with the full chat</p>
                  </div>
                </figure>
              </div>
            </div>
          </section>

          {/* ---------- definition ---------- */}
          <section className="section section-white" id="what-is" aria-labelledby="what-is-title">
            <div className="wrap">
              <div className="section-head">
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
                <AppVsApi />
              </div>
              <dl className="def-list">
                  <div>
                    <dt>WhatsApp Business app</dt>
                    <dd>Meta&apos;s free app for small businesses, run from a phone</dd>
                  </div>
                  <div>
                    <dt>WhatsApp Business API (Business Platform)</dt>
                    <dd>Meta&apos;s interface for companies, used through a partner or your own developers</dd>
                  </div>
                  <div>
                    <dt>24-hour customer service window</dt>
                    <dd>Opens each time a customer messages you, and your replies inside it are free service messages</dd>
                  </div>
                  <div>
                    <dt>Message template</dt>
                    <dd>A message Meta approves in advance, like an order update or a one-time password, that you can send outside the window</dd>
                  </div>
                </dl>
            </div>
          </section>

          {/* ---------- comparison ---------- */}
          <section className="section" id="compare" aria-labelledby="compare-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="compare-title">WhatsApp Business app vs API vs Support.Monster</h2>
                <p>Three ways a business in Pakistan can run customer support on WhatsApp, side by side</p>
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
                    {COMPARE.map(([row, app, api, us]) => (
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
                <h2 id="pricing-title">What the WhatsApp Business API costs in Pakistan</h2>
                <p>
                  Two things make up the bill: Meta&apos;s charge per delivered message, which is the same whichever partner you choose, and the platform you
                  run it on
                </p>
              </div>
              <div className="pricing-grid">
                <div>
                  <h3>Meta&apos;s message rates for Pakistan</h3>
                  <div className="table-wrap rates-wrap">
                    <table className="rates">
                      <thead>
                        <tr>
                          <th scope="col">Message type</th>
                          <th scope="col">Used for</th>
                          <th scope="col" className="num">
                            Rate (USD)
                          </th>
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
                </div>
                <div>
                  <div className="plans">
                    <div className="plan">
                      <span className="tag">Standard</span>
                      <h3>Everything to run AI support on WhatsApp</h3>
                      <p className="price">
                        $50 <small>a month</small>
                      </p>
                      <p className="plan-note">$40 a month billed annually, plus $100 one-time onboarding</p>
                      <ul className="ticks">
                        <li>25,000 messages a month</li>
                        <li>5 team members, 2 workspaces</li>
                        <li>All channels, unlimited chatbots and knowledge sources</li>
                        <li>WhatsApp number setup included in onboarding</li>
                      </ul>
                    </div>
                    <div className="plan plan-featured">
                      <span className="badge">Recommended</span>
                      <span className="tag">Managed service</span>
                      <h3>Let our team run it for you</h3>
                      <p className="price">
                        $450 <small>a month and up</small>
                      </p>
                      <p className="plan-note">Optional, on top of any plan</p>
                      <ul className="ticks">
                        <li>We build and tune your chatbots</li>
                        <li>We run your broadcasts and cost reviews</li>
                        <li>Monthly performance reporting</li>
                        <li>Growth ($1,040) and Business ($1,875) tiers</li>
                      </ul>
                    </div>
                  </div>
                  <p className="plans-foot">
                    Meta&apos;s message charges are passed through with no markup.{" "}
                    <a href={`${PROD}/pricing`} data-cta="pricing_link" data-cta-location="pricing">
                      See every plan and add-on
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- how it works / E-E-A-T ---------- */}
          <section className="section" id="how-it-works" aria-labelledby="how-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="how-title">How the AI agent runs your WhatsApp support</h2>
                <p>Every message takes the same path, and your team can step in at any point</p>
              </div>
              <ol className="flow" aria-label="How a WhatsApp message flows through Support.Monster">
                {FLOW.map(([icon, label, text]) => (
                  <li key={label}>
                    <span className="flow-icon">
                      <Icon name={icon} />
                    </span>
                    <b>{label}</b>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <ul className="points">
                {POINTS.map(([icon, title, text]) => (
                  <li key={title}>
                    <span className="pt-icon">
                      <Icon name={icon} size={20} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* ---------- setup steps ---------- */}
          <section className="section section-white" id="setup" aria-labelledby="setup-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="setup-title">How to get the WhatsApp Business API in Pakistan, in 5 steps</h2>
              </div>
              <ol className="steps">
                {STEPS.map(([title, text]) => (
                  <li key={title}>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* ---------- proof ---------- */}
          <section className="section" aria-labelledby="proof-title">
            <div className="wrap proof">
              <h2 id="proof-title">Built and proven inside Bykea, on millions of customer conversations a month</h2>
              <p>
                Support.Monster comes from Bykea, the Pakistani ride-hailing, delivery and payments app. We run AI support for teams in{" "}
                <a href={`${PROD}/financial-services`}>financial services</a>, <a href={`${PROD}/healthcare`}>healthcare</a>,{" "}
                <a href={`${PROD}/retail`}>retail</a> and <a href={`${PROD}/travel`}>travel</a>.
              </p>
            </div>
          </section>

          {/* ---------- conversion ---------- */}
          <section className="section section-white" id="get-started" aria-labelledby="start-title">
            <div className="wrap">
              <div className="section-head">
                <h2 id="start-title">Talk to an engineer about your setup</h2>
                <p>Tell us what the agent should handle and what it connects to, and an engineer will come prepared</p>
              </div>
              <DeploymentPicker />
              <div className="convert">
                <div className="option">
                  <span className="pt-icon">
                    <Icon name="calendar" size={20} />
                  </span>
                  <h3>Book a 30-minute deployment review</h3>
                  <p>Pick a time that suits you, and an engineer walks through your setup, volumes, integrations and rollout</p>
                  <BookButton location="get_started">Book a review</BookButton>
                </div>
                <div className="option">
                  <span className="pt-icon">
                    <Icon name="call" size={20} />
                  </span>
                  <h3>Request a phone callback</h3>
                  <p>Leave your number and the team will call you back</p>
                  <CallbackForm />
                </div>
                <div className="option">
                  <span className="pt-icon">
                    <Icon name="bot" size={20} />
                  </span>
                  <h3>Try the live AI agent</h3>
                  <p>Message the agent on WhatsApp now and see how it answers, voice notes included</p>
                  <a className="btn btn-secondary" href={DEMO_LINK} data-cta="demo" data-cta-location="get_started" target="_blank" rel="noopener">
                    <WaIcon />
                    Open WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ---------- FAQ ---------- */}
          <section className="section" id="faq" aria-labelledby="faq-title">
            <div className="wrap">
              <div className="section-head">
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
              <p className="updated">
                Updated <time dateTime={UPDATED}>12 December 2026</time>
              </p>
            </div>
          </section>

          {/* ---------- closing ---------- */}
          <section className="close" aria-labelledby="close-title">
            <div className="wrap">
              <h2 id="close-title">Your customers in Pakistan already message you on WhatsApp</h2>
              <p>Let an AI agent answer them in Urdu, Roman Urdu or English, and pass the hard ones to your team</p>
              <div className="cta-row">
                <BookButton location="closing" />
                <a className="btn btn-ghost" href={DEMO_LINK} data-cta="demo" data-cta-location="closing" target="_blank" rel="noopener">
                  Try the live AI agent
                </a>
              </div>
            </div>
          </section>
        </article>
      </main>

      <a className="wa-float" href={CHAT_LINK} data-cta="chat" data-cta-location="floating_button" target="_blank" rel="noopener" aria-label="Chat with Support.Monster on WhatsApp">
        <WaIcon />
      </a>
    </>
  );
}
