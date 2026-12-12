"use client";

import { useEffect } from "react";
import { calendlyUtm, initAttribution, track } from "@/lib/track";

declare global {
  interface Window {
    Calendly?: { initPopupWidget: (o: { url: string }) => void };
  }
}

let calendlyLoading: Promise<void> | null = null;

// Calendly's widget is ~100 KB, so it loads on the first booking click, not with the page.
function loadCalendly() {
  calendlyLoading ??= new Promise<void>((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://assets.calendly.com/assets/external/widget.js";
    js.async = true;
    js.onload = () => resolve();
    js.onerror = () => {
      calendlyLoading = null;
      reject(new Error("calendly failed to load"));
    };
    document.head.appendChild(js);
  });
  return calendlyLoading;
}

// One listener for the whole page: any element with data-cta is tracked here.
//   data-cta="book"  opens the Calendly popup (falls back to the plain link)
//   data-cta="demo"  start_live_ai_demo
//   data-cta="chat"  whatsapp_or_social_chat_click
//   anything else    cta_click
export default function Tracking() {
  useEffect(() => {
    initAttribution();

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element).closest<HTMLAnchorElement>("[data-cta]");
      if (!el) return;
      const cta = el.dataset.cta!;
      const location = el.dataset.ctaLocation ?? "unknown";

      if (cta === "demo") return track("start_live_ai_demo", { cta_location: location, demo_channel: "whatsapp" });
      if (cta === "chat") return track("whatsapp_or_social_chat_click", { cta_location: location, chat_channel: "whatsapp" });
      track("cta_click", { cta_name: cta, cta_location: location });
      if (cta !== "book" || e.metaKey || e.ctrlKey || e.shiftKey) return;

      e.preventDefault();
      // encodeURIComponent, not URLSearchParams: Calendly would store "+" for spaces literally.
      const qs = Object.entries(calendlyUtm()).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join("&");
      const url = `${el.href}${el.href.includes("?") ? "&" : "?"}${qs}`;
      loadCalendly()
        .then(() => {
          window.Calendly!.initPopupWidget({ url });
          track("booking_widget_open", { cta_location: location });
        })
        .catch(() => window.open(url, "_blank", "noopener"));
    };

    // Calendly reports progress with postMessage. Only a confirmed booking is the conversion.
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://calendly.com" || typeof e.data?.event !== "string") return;
      if (e.data.event === "calendly.date_and_time_selected") track("booking_time_selected");
      if (e.data.event === "calendly.event_scheduled") {
        track("book_deployment_review", { booking_tool: "calendly", value: 1, currency: "USD" });
      }
    };

    // <details> toggle doesn't bubble, so listen in the capture phase.
    const onToggle = (e: Event) => {
      const d = e.target as HTMLDetailsElement;
      if (d.matches?.("[data-faq]") && d.open) track("faq_open", { faq_question: d.dataset.faq });
    };

    document.addEventListener("click", onClick);
    document.addEventListener("toggle", onToggle, true);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("toggle", onToggle, true);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return null;
}
