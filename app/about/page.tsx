import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DEPARTMENTS, FAMILIES, SITE } from "@/lib/data";
import { IconArrow } from "@/components/icons";
import { Cta, DeptCard, PageHero } from "@/components/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "SurgiCore International is a manufacturer and global supplier of surgical, dental, veterinary and personal-care instruments, with 37 instrument families across eight departments.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["About"]]} title="About SurgiCore International" image="/images/departments/orthopedic.jpg">
        Instruments for your practice. Support for your requirements.
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">Our story</div>
            <h2>A focused supplier, committed to your requirements</h2>
            <p className="lead">{SITE.tagline}</p>
            <p>SurgiCore International brings surgical, dental, veterinary and personal-care instruments together in one catalogue, helping you explore the options for your requirements.</p>
            <p>Browse by department, review each instrument family and choose the options and quantities you need. Share your selection with our team to request pricing and availability before confirming an order.</p>
            <ul className="checks">
              <li><div><b>{FAMILIES.length} instrument families, {DEPARTMENTS.length} departments</b><span>One catalogue for surgery, dentistry, orthopedics, gynecology, veterinary, livestock, beauty and barbering.</span></div></li>
              <li><div><b>Tailored to your requirements</b><span>Design, size, finish and branding options reviewed with you before quotation, including OEM and private label.</span></div></li>
              <li><div><b>Global supply</b><span>Delivery options to your country confirmed with every quotation.</span></div></li>
            </ul>
          </div>
          <div className="split-img"><Image src="/images/departments/general-surgical.jpg" alt="Surgeons using instruments from a sterile tray" fill sizes="(max-width:900px) 100vw, 560px" /></div>
        </div>
      </section>

      <section className="section dark">
        <div className="wrap split rev">
          <div>
            <div className="eyebrow" style={{ color: "#5cc3f5" }}>How we work with you</div>
            <h2>Clear quotations, no surprises</h2>
            <p className="lead">Every order starts with a conversation. We confirm specifications, pricing, availability and delivery in writing before you commit, and no payment is taken when you send an enquiry.</p>
            <ul className="checks">
              <li><div><b>Reference codes on every family</b><span>Parent and family codes make it easy to specify exactly what you need.</span></div></li>
              <li><div><b>Specifications confirmed for you</b><span>Material and finish options depend on the instrument; our team confirms what is available.</span></div></li>
              <li><div><b>Support after delivery</b><span>If anything is damaged, missing or incorrect, contact us and we will review it with you.</span></div></li>
            </ul>
            <div style={{ marginTop: 28 }}><Link className="btn btn-white" href="/how-to-order">How ordering works <IconArrow size={16} /></Link></div>
          </div>
          <div className="split-img" style={{ background: "#0a1f38" }}><Image src="/images/world-map.jpg" alt="Map illustrating SurgiCore International's global supply" fill sizes="(max-width:900px) 100vw, 560px" /></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="head"><div><div className="eyebrow">What we supply</div><h2>Our eight departments</h2></div></div>
          <div className="dept-grid">{DEPARTMENTS.map((d) => <DeptCard key={d.code} dept={d} />)}</div>
        </div>
      </section>
      <Cta />
    </>
  );
}
