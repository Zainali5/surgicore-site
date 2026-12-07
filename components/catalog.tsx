import Link from "next/link";
import { CATEGORIES, PRODUCTS, productsIn, type Category } from "@/lib/data";
import { PageHero } from "./site";
import { ProductBrowser } from "./browser";

/** Shared layout for /products and /products/[category]. */
export function Catalog({ category }: { category?: Category }) {
  const products = category ? productsIn(category.slug) : PRODUCTS;
  return (
    <>
      <PageHero
        crumbs={category ? [["Home", "/"], ["Products", "/products"], [category.short]] : [["Home", "/"], ["Products"]]}
        title={category ? category.name : "All products"}
      >
        {category ? category.blurb : "Choose a size, add instruments to your Quote List, then send it to us for a quotation."}
      </PageHero>
      <section style={{ paddingTop: 40, background: "var(--bg)" }}>
        <div className="wrap layout">
          <nav className="side" aria-label="Departments">
            <Link href="/products" className={!category ? "on" : undefined}>All products<span>{PRODUCTS.length}</span></Link>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/products/${c.slug}`} className={category?.slug === c.slug ? "on" : undefined}>
                {c.short}<span>{productsIn(c.slug).length}</span>
              </Link>
            ))}
          </nav>
          <ProductBrowser products={products} />
        </div>
      </section>
    </>
  );
}
