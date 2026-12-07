import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/data";
import { FAQS } from "@/lib/content";
import { IconArrow, IconDoc } from "@/components/icons";
import { Cta, PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "How to Order",
  description: "How to request a quotation from SurgiCore International: choose your instruments, share your requirements and receive a tailored quotation. No payment is taken online.",
  alternates: { canonical: "/how-to-order" },
};

const STEPS = [
  ["Explore the catalogue", "Browse departments or search by instrument name or product code. You can also download the full catalogue as a PDF."],
  ["Build your Quote List", "Add the instrument families you need. Set quantities and note the models, sizes, materials, finishes or branding you require."],
  ["Send your request", "Add your contact and delivery details, then send your list to our team by WhatsApp or email in one click."],
  ["Review your quotation", "Our team confirms specifications, pricing, availability and delivery in writing before you confirm an order."],
];

export default function HowToOrderPage() {
  const ordering = FAQS.find((g) => g.h === "Ordering")?.qa ?? [];
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["How to order"]]} title="How to request a quotation" image="/images/hero-tray.jpg">
        Choose your instruments. Share your requirements. Receive a tailored quotation.
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="steps">
            {STEPS.map(([t, d], i) => <div className="step" key={t}><div className="n">0{i + 1}</div><h3>{t}</h3><p>{d}</p></div>)}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 32 }}>
            <Link className="btn btn-primary" href="/products">Browse instruments <IconArrow size={16} /></Link>
            <a className="btn btn-outline" href={SITE.catalogue.href} target="_blank" rel="noopener"><IconDoc size={17} /> Download catalogue</a>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Before you send</div>
            <h2>Have this information ready</h2>
            <ul className="checks">
              <li><div><b>Instrument names or codes</b><span>Include the instrument family name or reference code (for example SUB-0002) for each item.</span></div></li>
              <li><div><b>Options and quantities</b><span>Preferred models, sizes, materials, finishes and how many of each you need.</span></div></li>
              <li><div><b>Delivery country and city</b><span>So we can confirm shipping options, timing and costs with your quotation.</span></div></li>
              <li><div><b>Contact details</b><span>Your name, email address and, if you prefer, a phone or WhatsApp number.</span></div></li>
            </ul>
            <p className="muted" style={{ marginTop: 22 }}>No payment is taken when you send a quotation request.</p>
          </div>
          <div>
            {ordering.map(([q, a], i) => <details className="qa" key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            <p style={{ marginTop: 22 }}><Link className="link-arrow" href="/faqs">All FAQs →</Link> &nbsp; <Link className="link-arrow" href="/delivery">Delivery →</Link> &nbsp; <Link className="link-arrow" href="/returns">Returns →</Link></p>
          </div>
        </div>
      </section>
      <Cta title="Ready to request a quotation?" text="Add instruments to your Quote List, or send us your requirements directly." />
    </>
  );
}
