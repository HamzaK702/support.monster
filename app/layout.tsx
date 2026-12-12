import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Script from "next/script";
import { Plus_Jakarta_Sans } from "next/font/google";
import Tracking from "@/components/Tracking";
import { CALENDLY_URL, PROD, SITE_URL } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{ url: "/favicon.ico" }, { url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: "/brand/apple-touch-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#820076" };

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;

const NAV = [
  { href: `${PROD}/#engineering`, label: "Engineering" },
  { href: `${PROD}/#solutions`, label: "Solutions" },
  { href: `${PROD}/#how-it-works`, label: "How it works" },
  { href: `${PROD}/#integrations`, label: "Integrations" },
  { href: `${PROD}/pricing`, label: "Pricing" },
];

const FOOTER = [
  {
    title: "Product",
    links: [
      [`${PROD}/whatsapp-chatbot`, "WhatsApp Chatbot"],
      [`${PROD}/whatsapp-marketing`, "WhatsApp Marketing"],
      [`${PROD}/whatsapp-calling`, "Why WhatsApp Calling"],
      [`${PROD}/pricing`, "Pricing"],
    ],
  },
  {
    title: "WhatsApp API",
    links: [["/whatsapp-business-api/pakistan", "WhatsApp Business API Pakistan"]],
  },
  {
    title: "Industries",
    links: [
      [`${PROD}/financial-services`, "Financial services"],
      [`${PROD}/healthcare`, "Healthcare"],
      [`${PROD}/retail`, "Retail"],
      [`${PROD}/travel`, "Travel"],
    ],
  },
  {
    title: "Compare",
    links: [
      [`${PROD}/vs-respond-io`, "vs Respond.io"],
      [`${PROD}/vs-wati`, "vs WATI"],
      [`${PROD}/vs-interakt`, "vs Interakt"],
      [`${PROD}/compare`, "All comparisons"],
    ],
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        {/* Consent Mode v2 defaults before any tag loads: denied in the UK/EEA until a CMP grants it. */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',region:['GB','IS','LI','NO','CH','AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE']});
gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});`}
        </Script>
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="wrap">
            <a className="logo" href={`${PROD}/`} aria-label="Support.Monster home">
              <Image src="/brand/logo-horizontal.png" alt="Support.Monster by Bykea" width={186} height={24} priority />
            </a>
            <nav aria-label="Main">
              <ul className="nav-links">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a href={n.href}>{n.label}</a>
                  </li>
                ))}
                <li>
                  <a className="btn btn-primary" href={CALENDLY_URL} data-cta="book" data-cta-location="header">
                    Book a Call
                  </a>
                </li>
              </ul>
              <details className="nav-mobile">
                <summary aria-label="Menu">
                  <svg width="18" height="14" viewBox="0 0 18 14" aria-hidden="true">
                    <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </summary>
                <ul>
                  {NAV.map((n) => (
                    <li key={n.href}>
                      <a href={n.href}>{n.label}</a>
                    </li>
                  ))}
                  <li>
                    <a href={CALENDLY_URL} data-cta="book" data-cta-location="mobile_menu">
                      Book a Call
                    </a>
                  </li>
                </ul>
              </details>
            </nav>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <div className="wrap narrow">
            <div className="footer-grid">
              <div className="footer-brand">
                <Image src="/brand/logo-horizontal.png" alt="Support.Monster by Bykea" width={263} height={34} />
                <p>Engineers who run your customer support on AI, across every channel your customers use.</p>
              </div>
              {FOOTER.map((col) => (
                <nav className="footer-col" key={col.title} aria-label={col.title}>
                  <h2>{col.title}</h2>
                  <ul>
                    {col.links.map(([href, label]) => (
                      <li key={href}>
                        <a href={href}>{label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
            <div className="footer-bottom">
              <p>© 2026 Support.Monster by Bykea. Prototype page built for the Support.Monster growth engineer case study.</p>
              <div className="footer-legal">
                <a href={`${PROD}/privacy`}>Privacy Policy</a>
                <a href={`${PROD}/terms`}>Terms & Conditions</a>
              </div>
            </div>
          </div>
        </footer>

        <Tracking />
        {GTM_ID && (
          <Script id="gtm" strategy="lazyOnload">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
