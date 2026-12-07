import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FAMILIES, SITE, deptByCode, familiesIn, familyBy, familyImage, familyUrl, waLink } from "@/lib/data";
import { AddToQuoteBox } from "@/components/quote";
import { IconDoc, IconWhatsApp } from "@/components/icons";
import { Cta, FamilyCard } from "@/components/site";

export function generateStaticParams() {
  return FAMILIES.map((f) => ({ dept: deptByCode(f.dept).slug, family: f.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[dept]/[family]">): Promise<Metadata> {
  const { dept, family } = await params;
  const f = familyBy(dept, family);
  if (!f) return {};
  return {
    title: `${f.name} (${f.code})`,
    description: `${f.summary} Reference ${f.code}, ${deptByCode(f.dept).name} (${f.dept}). Request a quotation from SurgiCore International.`,
    alternates: { canonical: familyUrl(f) },
    openGraph: { images: [familyImage(f)] },
  };
}

export default async function FamilyPage({ params }: PageProps<"/products/[dept]/[family]">) {
  const { dept, family } = await params;
  const f = familyBy(dept, family);
  if (!f) notFound();
  const d = deptByCode(f.dept);
  const siblings = familiesIn(d.code).filter((x) => x.code !== f.code);
  const related = siblings.length >= 4 ? siblings.slice(0, 4) : [...siblings, ...FAMILIES.filter((x) => x.dept !== d.code)].slice(0, 4);
  const ref = { code: f.code, name: f.name, image: familyImage(f), url: familyUrl(f) };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: f.name,
        sku: f.code,
        category: d.name,
        description: f.summary,
        image: `${SITE.url}${ref.image}`,
        brand: { "@type": "Brand", name: SITE.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
          { "@type": "ListItem", position: 2, name: "Instruments", item: `${SITE.url}/products` },
          { "@type": "ListItem", position: 3, name: d.name, item: `${SITE.url}/products/${d.slug}` },
          { "@type": "ListItem", position: 4, name: f.name, item: `${SITE.url}${ref.url}` },
        ],
      },
    ],
  };

  return (
    <>
      <div style={{ borderBottom: "1px solid var(--line)", background: "var(--bg)" }}>
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb" style={{ color: "var(--muted)", margin: 0, padding: "14px 0" }}>
            <Link href="/" style={{ color: "var(--muted)" }}>Home</Link><span className="sep">/</span>
            <Link href="/products" style={{ color: "var(--muted)" }}>Instruments</Link><span className="sep">/</span>
            <Link href={`/products/${d.slug}`} style={{ color: "var(--muted)" }}>{d.short}</Link><span className="sep">/</span>
            <span aria-current="page" style={{ color: "var(--ink)" }}>{f.name}</span>
          </nav>
        </div>
      </div>

      <section className="section" style={{ paddingTop: 48 }}>
        <div className="wrap pd">
          <div className="pd-img"><Image src={ref.image} alt={`SurgiCore ${f.name.toLowerCase()}`} fill priority sizes="(max-width:900px) 100vw, 620px" /></div>
          <div>
            <div className="codes"><span className="code-tag">{f.code}</span><span className="code-tag grey">Parent {f.dept}</span></div>
            <h1>{f.name}</h1>
            <p className="lead">{f.summary}</p>
            <table className="spec">
              <tbody>
                <tr><th>Instrument family</th><td>{f.name}</td></tr>
                <tr><th>Family code</th><td>{f.code}</td></tr>
                <tr><th>Department</th><td><Link href={`/products/${d.slug}`}>{d.name}</Link> ({d.code})</td></tr>
                <tr><th>Models, sizes and finishes</th><td>Confirmed with your quotation</td></tr>
                <tr><th>Custom and private label</th><td>Available on request</td></tr>
              </tbody>
            </table>
            <AddToQuoteBox family={ref} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
              <a className="btn btn-wa" style={{ flex: 1 }} target="_blank" rel="noopener" href={waLink(`Hello SurgiCore, I'd like a quotation for ${f.name} (${f.code}).`)}><IconWhatsApp /> Ask on WhatsApp</a>
              <a className="btn btn-outline" style={{ flex: 1 }} href={SITE.catalogue.href} target="_blank" rel="noopener"><IconDoc size={17} /> Catalogue (PDF)</a>
            </div>
            <div className="include">
              <h3>Include in your request</h3>
              <ul>
                <li>The family code <b>{f.code}</b> and any specific models you need</li>
                <li>Preferred sizes, materials and finishes</li>
                <li>Quantities and any branding or packaging requirements</li>
                <li>Your delivery country and city</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-soft">
        <div className="wrap">
          <div className="head">
            <div><div className="eyebrow">{siblings.length ? `More ${d.short.toLowerCase()}` : "Related"}</div><h2>Related instrument families</h2></div>
            <Link className="btn btn-outline" href={`/products/${d.slug}`}>All {d.short.toLowerCase()} instruments</Link>
          </div>
          <div className="fam-grid">{related.map((x) => <FamilyCard key={x.code} family={x} />)}</div>
        </div>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
