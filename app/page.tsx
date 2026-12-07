import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, FEATURED, PRODUCTS } from "@/lib/data";
import { SCENES } from "@/lib/images";
import { CategoryCard, CtaBand, Ph, ProductCard } from "@/components/site";

export default function Home() {
  const featured = FEATURED.map((c) => PRODUCTS.find((p) => p.code === c)!);
  return (
    <>
      <section className="hero">
        {SCENES.hero && <div className="hero-bg"><Image src={SCENES.hero.src} alt="" fill priority sizes="100vw" /></div>}
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow" style={{ color: "#7fd6de" }}>Manufacturer · Exporter · OEM</div>
            <h1>Surgical, dental &amp; veterinary instruments, made to your specification.</h1>
            <p>We manufacture instruments in <Ph>Sialkot, Pakistan</Ph> and supply hospitals, clinics, distributors and private-label brands in <Ph>40+</Ph> countries.</p>
            <div className="cta">
              <Link className="btn btn-primary" href="/products">Browse products</Link>
              <Link className="btn btn-ghost" href="/contact">Request a quotation</Link>
            </div>
          </div>
          <div className="hero-card">
            <h3>Prices on request · Reply within <Ph>1 business day</Ph></h3>
            <ol>
              <li>Add the instruments you need to your <b>Quote List</b>.</li>
              <li>Set sizes and quantities, then send the list to us.</li>
              <li>We confirm price, lead time and shipping. No payment online.</li>
            </ol>
          </div>
        </div>
        <div className="trust"><div className="wrap">
          <div><b><Ph>ISO 13485</Ph></b><span>Certified quality management</span></div>
          <div><b><Ph>CE marked</Ph></b><span>Medical device conformity</span></div>
          <div><b>OEM &amp; private label</b><span>Your brand, laser-marked</span></div>
          <div><b>Worldwide delivery</b><span>DHL, FedEx or sea freight</span></div>
        </div></div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">Product range</div>
          <h2>Shop by department</h2>
          <p className="lead">Eight departments covering surgery, dentistry, veterinary care and personal grooming.</p>
          <div className="cat-grid">{CATEGORIES.map((c) => <CategoryCard key={c.slug} slug={c.slug} />)}</div>
        </div>
      </section>

      <section style={{ background: "var(--bg)" }}>
        <div className="wrap">
          <div className="prod-head">
            <div><div className="eyebrow">Popular instruments</div><h2>Best-selling patterns</h2></div>
            <Link className="btn btn-outline" href="/products">View all products →</Link>
          </div>
          <div className="prod-grid" style={{ marginTop: 28 }}>{featured.map((p) => <ProductCard key={p.code} product={p} />)}</div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="eyebrow">How ordering works</div>
          <h2>From enquiry to delivery in four steps</h2>
          <div className="steps four">
            <div className="step"><div className="n">1</div><h3>Build your list</h3><p>Add instruments to your Quote List with sizes and quantities.</p></div>
            <div className="step"><div className="n">2</div><h3>Get a quotation</h3><p>We reply with prices, lead time and shipping cost within <Ph>1 business day</Ph>.</p></div>
            <div className="step"><div className="n">3</div><h3>Approve samples</h3><p>For new or custom items we can send samples before bulk production.</p></div>
            <div className="step"><div className="n">4</div><h3>Production &amp; shipping</h3><p>Every batch is inspected, packed and shipped with tracking.</p></div>
          </div>
          <p style={{ marginTop: 22 }}><Link href="/how-to-order">Read the full ordering guide →</Link></p>
        </div>
      </section>

      <section style={{ background: "var(--navy)", color: "#fff" }}>
        <div className="wrap split">
          <div>
            <div className="eyebrow" style={{ color: "#7fd6de" }}>About SurgiCore</div>
            <h2 style={{ color: "#fff" }}>Why buyers choose us</h2>
            <div className="why one">
              <div><h3>Own manufacturing</h3><p>Forging, machining, heat treatment and finishing under one roof.</p></div>
              <div><h3>Inspected batches</h3><p>Hardness, sharpness and corrosion tests on every batch, with certificates on request.</p></div>
              <div><h3>Custom &amp; private label</h3><p>Your logo laser-marked, custom patterns from drawings or samples, and branded packaging.</p></div>
            </div>
            <p style={{ marginTop: 24 }}><Link href="/about" style={{ color: "#7fd6de" }}>More about our company and certificates →</Link></p>
          </div>
          {SCENES.workshop && (
            <div>
              <div className="split-img"><Image src={SCENES.workshop.src} alt="Steel being forged in a workshop" fill sizes="(max-width:960px) 100vw, 560px" /></div>
              <p className="credit" style={{ color: "#a9c0d6" }}>Example photo. Replace with a photo of the SurgiCore factory.</p>
            </div>
          )}
        </div>
      </section>

      <section id="catalogue" style={{ padding: "56px 0", borderBottom: "1px solid var(--line)" }}>
        <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ marginBottom: ".2em" }}>Full product catalogue (PDF)</h2>
            <p className="lead" style={{ margin: 0 }}>Every pattern with codes and sizes. <Ph>Link the real PDF here</Ph>.</p>
          </div>
          <a className="btn btn-primary" href="https://www.surgicoreinternational.com/catalogues" target="_blank" rel="noopener">View current catalogue</a>
        </div>
      </section>

      <CtaBand title="Need a price for your order?" text="Send your list of instruments and quantities. We reply within one business day." href="/contact" label="Request a quotation" />
    </>
  );
}
