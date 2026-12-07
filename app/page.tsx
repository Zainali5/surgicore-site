import Image from "next/image";
import Link from "next/link";
import { DEPARTMENTS, FAMILIES, FEATURED, SITE } from "@/lib/data";
import { HeroSearch } from "@/components/header";
import { IconArrow, IconDoc } from "@/components/icons";
import { Cta, DeptCard, FamilyCard } from "@/components/site";

const FAQ = [
  ["Can instruments be tailored to our requirements?", "Tell us about the design, size, finish or branding you need. Our team will review your requirements and explain which custom options are available before preparing a quotation."],
  ["Is there a minimum quantity for an order?", "Minimum quantities can vary by instrument and any custom requirements. Let us know what you need and how many items you would like. We will confirm the minimum quantity and pricing in your quotation."],
  ["Can you arrange delivery to my country?", "Share your delivery country and city, along with the instruments you need. Our team will check the available shipping options and confirm the estimated timing and costs with your quotation."],
  ["Does adding items to my Quote List confirm an order?", "No. Your Quote List is a list of instruments you would like to enquire about. Adding items or sending a quotation request does not take payment or confirm an order."],
];

export default function Home() {
  const featured = FEATURED.map((c) => FAMILIES.find((f) => f.code === c)!);
  return (
    <>
      <section className="hero">
        <div className="hero-bg"><Image src="/images/hero-tray.jpg" alt="" fill priority sizes="100vw" /></div>
        <div className="wrap">
          <div className="hero-inner">
            <div className="eyebrow">SurgiCore International</div>
            <h1>Precision instruments <span>chosen for your practice</span></h1>
            <p className="sub">{SITE.tagline} Browse 37 instrument families and request a tailored quotation.</p>
            <HeroSearch />
            <div className="hero-cta">
              <Link className="btn btn-primary" href="/products">Explore instruments <IconArrow size={17} /></Link>
              <a className="btn btn-ghost" href={SITE.catalogue.href} target="_blank" rel="noopener"><IconDoc size={17} /> Download catalogue</a>
            </div>
          </div>
        </div>
        <div className="facts">
          <div className="wrap">
            <div><b>8</b><span>Specialist departments</span></div>
            <div><b>37</b><span>Instrument families</span></div>
            <div><b>OEM</b><span>&amp; private-label options</span></div>
            <div><b>Global</b><span>Supply and delivery</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">Our departments</div>
              <h2>Instruments for every specialty</h2>
              <p className="lead">From operating theatres to dental clinics, veterinary practices, farms, salons and barbershops.</p>
            </div>
            <Link className="btn btn-outline" href="/products">View all instruments <IconArrow size={16} /></Link>
          </div>
          <div className="dept-grid">{DEPARTMENTS.map((d) => <DeptCard key={d.code} dept={d} />)}</div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow">Featured instruments</div>
              <h2>Popular instrument families</h2>
              <p className="lead">Every family has a reference code. Add families to your Quote List and tell us the models, sizes and quantities you need.</p>
            </div>
          </div>
          <div className="fam-grid">{featured.map((f) => <FamilyCard key={f.code} family={f} />)}</div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Tailored to you</div>
            <h2>Custom, OEM and private-label instruments</h2>
            <p className="lead">Tell us about the design, size, finish or branding you need. Our team reviews your requirements and explains the custom options available before preparing your quotation.</p>
            <ul className="checks">
              <li><div><b>Design and size</b><span>Tell us the design and size you need and we&apos;ll confirm what can be supplied.</span></div></li>
              <li><div><b>Materials and finishes</b><span>Options depend on the instrument. We confirm the available specifications before you order.</span></div></li>
              <li><div><b>Your branding</b><span>OEM and private-label options for distributors and brands.</span></div></li>
            </ul>
            <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link className="btn btn-primary" href="/contact#enquiry">Discuss a custom order</Link>
              <Link className="btn btn-outline" href="/faqs">Read the FAQs</Link>
            </div>
          </div>
          <div className="split-img"><Image src="/images/departments/general-surgical.jpg" alt="Surgical instruments being prepared on a sterile tray" fill sizes="(max-width:900px) 100vw, 560px" /></div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap">
          <div className="head">
            <div>
              <div className="eyebrow" style={{ color: "#5cc3f5" }}>How ordering works</div>
              <h2>From your requirements to a quotation</h2>
              <p className="lead">No online payment. Our team confirms specifications, pricing, availability and delivery before you place an order.</p>
            </div>
            <Link className="btn btn-white" href="/how-to-order">Ordering guide <IconArrow size={16} /></Link>
          </div>
          <div className="steps">
            {[
              ["Explore the catalogue", "Browse departments or search by instrument name or product code."],
              ["Build your Quote List", "Add instrument families with quantities, models, sizes and finishes."],
              ["Send your request", "Send your list by WhatsApp or email in one click."],
              ["Review your quotation", "We confirm specifications, pricing, availability and delivery in writing."],
            ].map(([t, d], i) => (
              <div className="step" key={t}><div className="n">0{i + 1}</div><h3 style={{ color: "var(--navy)" }}>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="cat-band">
            <div>
              <div className="eyebrow" style={{ color: "#5cc3f5" }}>Instrument catalogue</div>
              <h2>The complete range in one PDF</h2>
              <p>All 37 instrument families across eight departments, with the parent and family reference codes you need for your enquiry.</p>
              <div className="meta"><span>PDF · {SITE.catalogue.size}</span><span>{SITE.catalogue.pages} pages</span><span>Updated {SITE.catalogue.updated}</span></div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn btn-primary" href={SITE.catalogue.href} download><IconDoc size={17} /> Download catalogue</a>
                <Link className="btn btn-ghost" href="/catalogue">View online</Link>
              </div>
            </div>
            <div className="img"><Image src="/images/open-catalogue.png" alt="SurgiCore International instrument catalogue" fill sizes="(max-width:900px) 100vw, 520px" /></div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap faq-grid">
          <div>
            <div className="eyebrow">FAQs</div>
            <h2>Questions before you order</h2>
            <p className="lead">For anything more specific, talk to our team.</p>
            <Link className="link-arrow" href="/faqs">See all FAQs →</Link>
          </div>
          <div>{FAQ.map(([q, a], i) => <details className="qa" key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </div>
      </section>

      <Cta />
    </>
  );
}
