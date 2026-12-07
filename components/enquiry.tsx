"use client";

import Link from "next/link";
import { useState } from "react";
import { waLink } from "@/lib/data";
import { useQuote } from "./quote";

const TYPES = ["Hospital / clinic", "Distributor / wholesaler", "Private-label brand", "Veterinary practice", "Salon / barber", "Other"];

/** Quotation request. Sends the visitor's details and Quote List to SurgiCore on WhatsApp. */
export function EnquiryForm() {
  const { items, ready, setOpen } = useQuote();
  const [sent, setSent] = useState(false);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k: string) => String(f.get(k) ?? "").trim();
    const optional = (label: string, key: string) => (v(key) ? [`${label}: ${v(key)}`] : []);
    const lines = [
      "Quotation request (via website)",
      "",
      `Name: ${v("name")}`,
      ...optional("Company", "company"),
      `Email: ${v("email")}`,
      ...optional("Phone", "phone"),
      `Country: ${v("country")}`,
      `Buyer type: ${v("type")}`,
      "",
      ...(items.length ? ["Items:", ...items.map((i) => `- ${i.code} ${i.name}, ${i.size} × ${i.qty}${i.note ? ` (${i.note})` : ""}`), ""] : []),
      `Requirements: ${v("message")}`,
    ];
    window.open(waLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="card" onSubmit={submit}>
      <div className="notice" style={{ marginBottom: 18 }}>
        {!ready ? "Loading your Quote List…" : items.length ? (
          <>
            <b>{items.length} item{items.length > 1 ? "s" : ""} from your Quote List will be included:</b>
            <ul style={{ margin: ".4rem 0 0", paddingLeft: "1.1rem" }}>
              {items.map((i) => <li key={`${i.code}-${i.size}`}>{i.code} {i.name}, {i.size} × {i.qty}{i.note && ` (${i.note})`}</li>)}
            </ul>
            <button type="button" className="linklike" onClick={() => setOpen(true)}>Edit list</button>
          </>
        ) : <>Your Quote List is empty. Describe what you need below, or <Link href="/products">add products first</Link>.</>}
      </div>
      <div className="grid2">
        <div className="field"><label htmlFor="name">Full name *</label><input id="name" name="name" required autoComplete="name" /></div>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" autoComplete="organization" /></div>
        <div className="field"><label htmlFor="email">Email *</label><input id="email" name="email" type="email" required autoComplete="email" /></div>
        <div className="field"><label htmlFor="phone">Phone / WhatsApp</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
        <div className="field"><label htmlFor="country">Country *</label><input id="country" name="country" required autoComplete="country-name" /></div>
        <div className="field"><label htmlFor="type">I am a…</label>
          <select className="f" id="type" name="type">{TYPES.map((t) => <option key={t}>{t}</option>)}</select></div>
      </div>
      <div className="field"><label htmlFor="message">Your requirements *</label>
        <textarea id="message" name="message" rows={5} required placeholder="Instrument names or codes, sizes, quantities, finish, branding…" /></div>
      <div className="field"><label className="check"><input type="checkbox" required /> I agree to be contacted about this enquiry (<Link href="/privacy">privacy policy</Link>).</label></div>
      <button className="btn btn-primary" type="submit">Send request on WhatsApp</button>
      <p className="hint" style={{ marginTop: 10 }}>Opens WhatsApp with your request already written. Just press send. <Ph2>Email delivery can be added once the business email is set up.</Ph2></p>
      {sent && <div className="ok" role="status">WhatsApp should have opened in a new tab with your request. If it didn&apos;t, message us on +92 308 5430325.</div>}
    </form>
  );
}

function Ph2({ children }: { children: React.ReactNode }) {
  return <span className="ph">{children}</span>;
}
