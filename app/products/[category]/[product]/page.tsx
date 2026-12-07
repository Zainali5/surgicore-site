import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, SITE, getCategory, getProduct, productsIn, waLink } from "@/lib/data";
import { productImage } from "@/lib/images";
import { AddToQuote } from "@/components/quote";
import { PageHero, Ph, ProductCard, ProductPhoto } from "@/components/site";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ category: p.category, product: p.slug }));
}

async function load(params: PageProps<"/products/[category]/[product]">["params"]) {
  const { category, product } = await params;
  const p = getProduct(product);
  if (!p || p.category !== category) return null;
  return { p, c: getCategory(category)! };
}

export async function generateMetadata({ params }: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const r = await load(params);
  if (!r) return {};
  const { p, c } = r;
  const img = productImage(p);
  return {
    title: `${p.name} (${p.code})`,
    description: `${p.name}, code ${p.code}. ${p.summary} Sizes: ${p.sizes.join(", ")}. Request a quotation from SurgiCore International.`,
    alternates: { canonical: `/products/${c.slug}/${p.slug}` },
    openGraph: img ? { images: [img.src] } : undefined,
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[category]/[product]">) {
  const r = await load(params);
  if (!r) notFound();
  const { p, c } = r;
  const related = productsIn(c.slug).filter((x) => x.code !== p.code)
    .concat(PRODUCTS.filter((x) => x.category !== c.slug)).slice(0, 4);
  const img = productImage(p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    category: c.name,
    description: p.summary,
    brand: { "@type": "Brand", name: SITE.name },
    ...(img ? { image: `${SITE.url}${img.src}` } : {}),
  };

  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Products", "/products"], [c.short, `/products/${c.slug}`], [p.name]]} title={p.name} />
      <section style={{ paddingTop: 48 }}>
        <div className="wrap pd">
          <div>
            <ProductPhoto product={p} sizes="(max-width:960px) 100vw, 560px" priority large />
            {img?.example && <p className="credit">Example photo of this instrument type. Replace with SurgiCore&apos;s own product photo.</p>}
          </div>
          <div>
            <div className="code">{p.code}</div>
            <p className="lead" style={{ marginTop: 6 }}>{p.summary} Reusable and autoclavable, in surgical-grade stainless steel. Satin or mirror finish, with your logo laser-marked on request.</p>
            <table className="spec-table">
              <tbody>
                <tr><th>Product code</th><td>{p.code}</td></tr>
                <tr><th>Department</th><td><Link href={`/products/${c.slug}`}>{c.short}</Link></td></tr>
                <tr><th>Sizes</th><td>{p.sizes.join(", ")}</td></tr>
                <tr><th>Material</th><td>Surgical-grade stainless steel <Ph>(confirm grade)</Ph></td></tr>
                <tr><th>Finish</th><td>Satin (matte) or mirror</td></tr>
                <tr><th>Sterilisation</th><td>Autoclavable</td></tr>
                <tr><th>Certification</th><td><Ph>CE · ISO 13485</Ph></td></tr>
                <tr><th>Minimum order</th><td><Ph>50 pieces</Ph> per size</td></tr>
              </tbody>
            </table>
            <AddToQuote code={p.code} name={p.name} sizes={p.sizes} withQty />
            <p className="hint" style={{ marginTop: 10 }}>Prices depend on quantity, finish and branding. We confirm everything in your quotation. No payment online.</p>
            <a className="btn btn-outline btn-block" style={{ marginTop: 8 }} target="_blank" rel="noopener"
              href={waLink(`Hello SurgiCore, I would like a price for ${p.code} ${p.name}.`)}>Ask about this item on WhatsApp</a>
          </div>
        </div>
      </section>
      <section style={{ background: "var(--bg)", paddingTop: 56 }}>
        <div className="wrap">
          <h2>Related instruments</h2>
          <div className="prod-grid" style={{ marginTop: 24 }}>{related.map((x) => <ProductCard key={x.code} product={x} />)}</div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
