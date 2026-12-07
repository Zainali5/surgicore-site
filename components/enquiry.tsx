"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SITE, mailLink, waLink } from "@/lib/data";
import { IconMail, IconWhatsApp } from "./icons";
import { useQuote } from "./quote";

const BUYER = ["Hospital / surgical centre", "Clinic / practice", "Distributor / wholesaler", "Private-label brand", "Veterinary / farm", "Salon / barber", "Other"];

/** Quotation request. Sends the details and Quote List by WhatsApp or email — no server needed. */
export function EnquiryForm() {
  const { items, ready, setOpen } = useQuote();
  const form = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState<"" | "wa" | "mail">("");

  function compose() {
    const f = new FormData(form.current!);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const opt = (label: string, k: string) => (v(k) ? [`${label}: ${v(k)}`] : []);
    return [
      "Quotation request — SurgiCore International website",
      "",
      `Name: ${v("name")}`,
      ...opt("Company", "company"),
      `Email: ${v("email")}`,
      ...opt("Phone", "phone"),
      `Country / city: ${v("country")}`,
      `Buyer type: ${v("type")}`,
      "",
      ...(items.length
        ? ["Instruments:", ...items.map((i) => `• ${i.name} (${i.code}) × ${i.qty}${i.note ? ` — ${i.note}` : ""}`), ""]
        : []),
      `Requirements: ${v("message") || "—"}`,
    ].join("\n");
  }

  function send(via: "wa" | "mail") {
    if (!form.current!.reportValidity()) return;
    const body = compose();
    if (via === "wa") window.open(waLink(body), "_blank", "noopener");
    else window.location.href = mailLink("Quotation request", body);
    setSent(via);
  }

  return (
    <form ref={form} className="card" id="enquiry" onSubmit={(e) => { e.preventDefault(); send("wa"); }}>
      <h2 style={{ fontSize: "1.5rem" }}>Request a quotation</h2>
      <div className="qsummary">
        {!ready ? "Loading your Quote List…" : items.length ? (
          <>
            <b>{items.length} instrument famil{items.length > 1 ? "ies" : "y"} from your Quote List will be included:</b>
            <ul>{items.map((i) => <li key={i.code}>{i.name} ({i.code}) × {i.qty}{i.note && ` — ${i.note}`}</li>)}</ul>
            <button type="button" className="linklike" onClick={() => setOpen(true)}>Edit Quote List</button>
          </>
        ) : <>Your Quote List is empty. Describe what you need below, or <Link href="/products">add instruments first</Link>.</>}
      </div>
      <div className="grid2">
        <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="company">Company / organisation</label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field"><label htmlFor="email">Email address *</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="country">Delivery country and city *</label><input id="country" name="country" required autoComplete="country-name" /></div>
        <div className="field"><label htmlFor="type">I am a…</label><select id="type" name="type">{BUYER.map((b) => <option key={b}>{b}</option>)}</select></div>
      </div>
      <div className="field">
        <label htmlFor="message">Your requirements{items.length ? "" : " *"}</label>
        <textarea id="message" name="message" rows={5} required={!items.length} placeholder="Instrument names or codes, models, sizes, materials, finishes, branding and quantities." />
        <span className="hint">Please do not include patient information or payment details.</span>
      </div>
      <div className="field">
        <label className="check"><input type="checkbox" required /> <span>I have read the <Link href="/privacy" target="_blank">privacy policy</Link> and agree to be contacted about this enquiry.</span></label>
      </div>
      <div className="send-row">
        <button className="btn btn-wa" type="submit"><IconWhatsApp /> Send via WhatsApp</button>
        <button className="btn btn-navy" type="button" onClick={() => send("mail")}><IconMail /> Send via email</button>
      </div>
      <p className="hint" style={{ marginTop: 12 }}>Your request opens in WhatsApp or your email app, ready to send to {SITE.email}. Sending an enquiry does not take payment or confirm an order.</p>
      {sent && (
        <div className="ok" role="status">
          {sent === "wa" ? "WhatsApp opened in a new tab with your request. Press send to deliver it." : "Your email app opened with your request. Press send to deliver it."}
          {" "}Didn&apos;t open? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
        </div>
      )}
    </form>
  );
}
