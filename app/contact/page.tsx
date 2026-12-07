import type { Metadata } from "next";
import { SITE, waLink } from "@/lib/data";
import { EnquiryForm } from "@/components/enquiry";
import { PageHero, Ph } from "@/components/site";

export const metadata: Metadata = {
  title: "Contact & Request a Quotation",
  description: `Request a quotation from SurgiCore International. Phone and WhatsApp ${SITE.phone}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["Contact"]]} title="Request a quotation">
        Tell us what you need. Items in your Quote List are included automatically. We reply within one business day.
      </PageHero>
      <section style={{ background: "var(--bg)", paddingTop: 48 }}>
        <div className="wrap contact-grid" style={{ marginTop: 0 }}>
          <div className="card">
            <h3 style={{ color: "var(--navy)" }}>Contact details</h3>
            <ul className="cinfo">
              <li><div><small>Phone / WhatsApp</small><a href={`tel:${SITE.phoneLink}`}>{SITE.phone}</a></div></li>
              <li><div><small>Email</small><Ph>{SITE.email}</Ph></div></li>
              <li><div><small>Factory address</small><Ph>{SITE.address}</Ph></div></li>
              <li><div><small>Business hours</small>{SITE.hours}</div></li>
            </ul>
            <a className="btn btn-primary" style={{ marginTop: 16, background: "#1fa855" }} href={waLink()} target="_blank" rel="noopener">Chat on WhatsApp</a>
            <div className="map-ph"><Ph>Embed a Google Map of the factory here</Ph></div>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  );
}
