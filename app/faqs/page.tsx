import type { Metadata } from "next";
import Link from "next/link";
import { FAQS } from "@/lib/content";
import { Cta, PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about quotations, minimum quantities, custom instruments, materials, delivery and returns at SurgiCore International.",
  alternates: { canonical: "/faqs" },
};

export default function FaqsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.flatMap((g) => g.qa).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["FAQs"]]} title="Frequently asked questions" image="/images/departments/general-surgical.jpg">
        Useful answers before you choose your instruments. For anything more specific, talk to our team.
      </PageHero>
      <section className="section">
        <div className="wrap faq-grid">
          <div>
            <div className="card" style={{ position: "sticky", top: 100 }}>
              <h3>Jump to a topic</h3>
              <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", display: "grid", gap: 8 }}>
                {FAQS.map((g) => <li key={g.h}><a className="link-arrow" href={`#${g.h.toLowerCase()}`}>{g.h} ({g.qa.length})</a></li>)}
              </ul>
              <p className="muted" style={{ fontSize: ".92rem" }}>Can&apos;t find your answer? Include your instrument name or code in an enquiry.</p>
              <Link className="btn btn-primary btn-block" href="/contact">Ask our team</Link>
            </div>
          </div>
          <div>
            {FAQS.map((g) => (
              <div className="faq-group" key={g.h} id={g.h.toLowerCase()} style={{ scrollMarginTop: 100 }}>
                <h2>{g.h}</h2>
                {g.qa.map(([q, a]) => <details className="qa" key={q}><summary>{q}</summary><p>{a}</p></details>)}
              </div>
            ))}
          </div>
        </div>
      </section>
      <Cta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
