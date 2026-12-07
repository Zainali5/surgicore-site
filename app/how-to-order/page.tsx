import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero, Ph } from "@/components/site";

export const metadata: Metadata = {
  title: "How to Order",
  description: "How to order from SurgiCore International: build a Quote List, receive a quotation, approve samples, and we ship worldwide.",
  alternates: { canonical: "/how-to-order" },
};

const FAQ = [
  ["Why can't I buy directly on the website?", "Most customers order in bulk, often with custom finishes or their own branding. A quotation gives you the right price for your exact order instead of a fixed retail price."],
  ["Can you put our brand on the instruments?", "Yes. We laser-mark your logo and can supply branded pouches, boxes and labels."],
  ["Can you make an instrument from our drawing or sample?", "Yes. Send a drawing, photos or a physical sample and we'll quote for production."],
  ["Which countries do you ship to?", "Worldwide. Shipping cost is included in your quotation."],
  ["Do you provide certificates and test reports?", "Yes. Material certificates and inspection reports are available with orders on request."],
];

export default function HowToOrderPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["How to order"]]} title="How to order">
        We sell by quotation, not online checkout. Prices depend on quantity, finish and branding, so we confirm everything with you first.
      </PageHero>

      <section>
        <div className="wrap">
          <div className="steps four" style={{ marginTop: 0 }}>
            <div className="step"><div className="n">1</div><h3>Build your Quote List</h3><p>Browse <Link href="/products">products</Link>, pick sizes and click <b>Add to Quote</b>. Set quantities and notes in your list.</p></div>
            <div className="step"><div className="n">2</div><h3>Send your request</h3><p>Submit the list from the <Link href="/contact">contact page</Link>. It arrives on our WhatsApp with every item listed.</p></div>
            <div className="step"><div className="n">3</div><h3>Receive a quotation</h3><p>Within <Ph>1 business day</Ph> we send prices, lead time, shipping cost and payment terms.</p></div>
            <div className="step"><div className="n">4</div><h3>Confirm &amp; ship</h3><p>Approve the quotation (and samples if needed). We produce, inspect and ship with tracking.</p></div>
          </div>
        </div>
      </section>

      <section id="shipping" style={{ background: "var(--bg)" }}>
        <div className="wrap faq-grid">
          <div><div className="eyebrow">Shipping &amp; payment</div><h2>The details</h2></div>
          <table className="spec-table" style={{ marginTop: 0, background: "#fff" }}>
            <tbody>
              <tr><th>Minimum order</th><td><Ph>50 pieces</Ph> per pattern (standard), <Ph>200 pieces</Ph> (custom / private label)</td></tr>
              <tr><th>Lead time</th><td>Stock items <Ph>7–10 days</Ph> · Custom production <Ph>4–6 weeks</Ph></td></tr>
              <tr><th>Shipping</th><td>DHL, FedEx or UPS for small orders. Sea or air freight for large orders.</td></tr>
              <tr><th>Payment</th><td>Bank transfer (T/T). <Ph>Add other accepted methods.</Ph></td></tr>
              <tr><th>Samples</th><td>Available before bulk orders. <Ph>State whether samples are free or paid.</Ph></td></tr>
              <tr><th>Returns</th><td>Defective items replaced free of charge. <Ph>Add the return period.</Ph></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="faq">
        <div className="wrap faq-grid">
          <div>
            <div className="eyebrow">FAQs</div>
            <h2>Common questions</h2>
            <p className="lead">Can&apos;t find your answer? <Link href="/contact">Contact us</Link> or message us on WhatsApp.</p>
          </div>
          <div>
            {FAQ.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <CtaBand title="Ready to get a price?" text="Start by adding instruments to your Quote List." href="/products" label="Browse products" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
