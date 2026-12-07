import type { Metadata } from "next";
import Link from "next/link";
import { SITE, waLink } from "@/lib/data";
import { EnquiryForm } from "@/components/enquiry";
import { IconDoc, IconMail, IconPhone, IconWhatsApp } from "@/components/icons";
import { PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "Contact Us & Request a Quotation",
  description: `Contact SurgiCore International for a quotation. Email ${SITE.email}, call or WhatsApp ${SITE.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Contact"]]} title="Contact our team" image="/images/departments/dental.jpg">
        Tell us which instruments you need. We&apos;ll help you with specifications, options and a quotation.
      </PageHero>
      <section className="section bg-soft" style={{ paddingTop: 56 }}>
        <div className="wrap contact-grid">
          <div style={{ display: "grid", gap: 20 }}>
            <div className="card">
              <h3>Get in touch</h3>
              <p className="muted" style={{ fontSize: ".94rem" }}>Use whichever method is most convenient for you.</p>
              <ul className="cinfo">
                <li><span className="ic"><IconMail /></span><div><small>Email</small><a href={`mailto:${SITE.email}`}>{SITE.email}</a></div></li>
                <li><span className="ic"><IconPhone /></span><div><small>Phone</small><a href={`tel:${SITE.phoneLink}`}>{SITE.phone}</a></div></li>
                <li><span className="ic"><IconWhatsApp /></span><div><small>WhatsApp</small><a href={waLink()} target="_blank" rel="noopener">Chat with our team</a></div></li>
              </ul>
              <a className="btn btn-wa btn-block" href={waLink("Hello SurgiCore, I'd like to discuss my instrument requirements.")} target="_blank" rel="noopener"><IconWhatsApp /> Start a WhatsApp chat</a>
            </div>
            <div className="card">
              <h3>What to include</h3>
              <ul style={{ margin: 0, paddingLeft: "1.1rem", color: "var(--muted)", fontSize: ".94rem" }}>
                <li>Instrument names or reference codes</li>
                <li>Models, sizes, materials, finishes and branding</li>
                <li>Quantities and your delivery country</li>
              </ul>
              <p className="hint" style={{ marginTop: 12 }}>Please do not include patient information or payment details.</p>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <Link className="btn btn-outline btn-sm" href="/products">Browse instruments</Link>
                <a className="btn btn-outline btn-sm" href={SITE.catalogue.href} target="_blank" rel="noopener"><IconDoc size={15} /> Catalogue</a>
              </div>
            </div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
