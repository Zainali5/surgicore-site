import Link from "next/link";
import type { Page } from "@/lib/content";
import { Cta, PageHero } from "./site";

/** Renders one of SurgiCore's policy pages (delivery, returns, privacy, terms). */
export function PolicyPage({ title, crumb, page, image }: { title: string; crumb: string; page: Page; image?: string }) {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], [crumb]]} title={title} image={image}>{page.intro}</PageHero>
      <section className="section">
        <div className="wrap prose">
          {page.sections.map((s) => (
            <div key={s.h}>
              <h2>{s.h}</h2>
              {s.p.map((p) => <p key={p}>{p}</p>)}
            </div>
          ))}
          <p style={{ marginTop: 40 }}><Link className="btn btn-primary" href="/contact">Contact our team</Link></p>
        </div>
      </section>
      <Cta />
    </>
  );
}
