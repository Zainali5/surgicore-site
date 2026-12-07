import Link from "next/link";
import { DEPARTMENTS, FAMILIES, familiesIn, type Department } from "@/lib/data";
import { FamilyBrowser } from "./browser";
import { Cta, PageHero } from "./site";

/** Shared layout for /products and /products/[dept]. */
export function Catalog({ dept }: { dept?: Department }) {
  const families = dept ? familiesIn(dept.code) : FAMILIES;
  return (
    <>
      <PageHero
        crumbs={dept ? [["Home", "/"], ["Instruments", "/products"], [dept.short]] : [["Home", "/"], ["Instruments"]]}
        title={dept ? dept.name : "All instruments"}
        image={dept ? dept.image : "/images/hero-tray.jpg"}
      >
        {dept
          ? `${dept.blurb} ${dept.code} · ${families.length} instrument families.`
          : `${FAMILIES.length} instrument families across ${DEPARTMENTS.length} departments. Add the families you need to your Quote List and request a tailored quotation.`}
      </PageHero>
      <section className="section bg-soft" style={{ paddingTop: 48 }}>
        <div className="wrap layout">
          <nav className="side" aria-label="Departments">
            <Link href="/products" className={!dept ? "on" : undefined} aria-current={!dept ? "page" : undefined}>All departments<span>{FAMILIES.length}</span></Link>
            {DEPARTMENTS.map((d) => (
              <Link key={d.code} href={`/products/${d.slug}`} className={dept?.code === d.code ? "on" : undefined} aria-current={dept?.code === d.code ? "page" : undefined}>
                {d.short}<span>{familiesIn(d.code).length}</span>
              </Link>
            ))}
          </nav>
          <div>
            <div className="note">Prices depend on model, quantity, finish and branding, so we quote each request individually. Add instrument families to your Quote List and our team will confirm specifications, pricing and availability.</div>
            <FamilyBrowser families={families} />
          </div>
        </div>
      </section>
      <Cta />
    </>
  );
}
