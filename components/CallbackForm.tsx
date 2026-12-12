"use client";

import { useState } from "react";
import { attributionParams, getSelection, track } from "@/lib/track";

type State = "idle" | "sending" | "sent" | "demo" | "error";

export default function CallbackForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");
  const [started, setStarted] = useState(false);

  const onFocus = () => {
    if (started) return;
    setStarted(true);
    track("callback_form_start", { form_name: "phone_callback" });
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const res = await fetch("/api/callback", {
      method: "POST",
      headers: { "content-type": "application/json" },
      // Attribution rides with the lead so the CRM knows its source, not only GA4.
      body: JSON.stringify({ ...data, ...getSelection(), page: location.pathname, attribution: attributionParams() }),
    }).catch(() => null);
    const body = await res?.json().catch(() => null);
    if (!res?.ok) {
      setError(body?.error ?? "Something went wrong. Please try again, or book a review instead.");
      return setState("error");
    }
    track("request_phone_callback", { form_name: "phone_callback", lead_delivery: body.delivered ? "webhook" : "demo" });
    setState(body.delivered ? "sent" : "demo");
  };

  if (state === "sent") {
    return (
      <p className="form-done" role="status">
        Thanks. Your request is in, and our team will call the number you gave.
      </p>
    );
  }
  if (state === "demo") {
    return (
      <p className="form-done" role="status">
        Request recorded. This prototype is not connected to the Support.Monster team, so nobody will call. To talk to them, book a
        deployment review.
      </p>
    );
  }

  return (
    <form className="callback" onSubmit={onSubmit} onFocus={onFocus}>
      <label>
        <span>Your name</span>
        <input name="name" autoComplete="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        <span>Phone or WhatsApp number</span>
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+92 3xx xxxxxxx" required pattern="\+?[0-9 \(\)\-]{8,20}" />
      </label>
      <label>
        <span>Company</span>
        <input name="company" autoComplete="organization" required maxLength={120} />
      </label>
      {/* Bots fill every field; people never see this one. */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <button className="btn btn-secondary" type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Request a phone callback"}
      </button>
      {state === "error" && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
