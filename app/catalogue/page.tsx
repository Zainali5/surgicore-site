import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DEPARTMENTS, SITE, familiesIn, familyUrl } from "@/lib/data";
import { IconDoc } from "@/components/icons";
import { Cta, PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Instrument Catalogue (PDF)",
  description: "Download the SurgiCore International instrument catalogue: 37 instrument families across eight departments, with parent and family reference codes.",
  alternates: { canonical: "/catalogue" },
};

export default function CataloguePage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Catalogue"]]} title="Instrument catalogue" image="/images/hero-tray.jpg">
        37 instrument families across eight departments, with the reference codes you need for your enquiry.
      </PageHero>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">{SITE.catalogue.updated} edition</div>
            <h2>Download the full catalogue</h2>
            <p className="lead">Find the instrument families you need, note their reference codes and share your requirements with our team. We confirm the available models, specifications, quantities and delivery options with your quotation.</p>
            <div className="codes" style={{ margin: "18px 0 26px" }}>
              <span className="code-tag grey">PDF</span><span className="code-tag grey">{SITE.catalogue.size}</span><span className="code-tag grey">{SITE.catalogue.pages} pages</span>
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a className="btn btn-primary" href={SITE.catalogue.href} download><IconDoc size={17} /> Download PDF</a>
              <a className="btn btn-outline" href={SITE.catalogue.href} target="_blank" rel="noopener">Open in browser</a>
            </div>
          </div>
          <div className="split-img" style={{ background: "var(--navy)", boxShadow: "none" }}>
            <Image src="/images/open-catalogue.png" alt="SurgiCore International instrument catalogue" fill sizes="(max-width:900px) 100vw, 560px" style={{ objectFit: "contain", padding: "6%" }} />
          </div>
        </div>
      </section>
      <section className="section bg-soft">
        <div className="wrap">
          <div className="head"><div><div className="eyebrow">What&apos;s inside</div><h2>Catalogue contents</h2></div></div>
          <div className="dept-grid" style={{ gap: 16 }}>
            {DEPARTMENTS.map((d, i) => (
              <div className="card" key={d.code} style={{ padding: 22 }}>
                <div className="codes" style={{ marginBottom: 8 }}><span className="code-tag">{d.code}</span><span className="code-tag grey">Page {i + 2}</span></div>
                <h3><Link href={`/products/${d.slug}`} style={{ color: "var(--navy)", textDecoration: "none" }}>{d.name}</Link></h3>
                <ul style={{ margin: 0, paddingLeft: "1.1rem", color: "var(--muted)", fontSize: ".9rem" }}>
                  {familiesIn(d.code).map((f) => <li key={f.code}><Link href={familyUrl(f)} style={{ color: "inherit" }}>{f.name}</Link> <span style={{ fontSize: ".78rem" }}>{f.code}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
