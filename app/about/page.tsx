import type { Metadata } from "next";
import Image from "next/image";
import { SCENES } from "@/lib/images";
import { CtaBand, PageHero, Ph } from "@/components/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "SurgiCore International manufactures surgical, dental and veterinary instruments in Sialkot, Pakistan, for hospitals, distributors and private-label brands worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero crumbs={[["Home", "/"], ["About"]]} title="About SurgiCore International">
        A manufacturer of precision instruments, supplying hospitals, distributors and private-label brands around the world.
      </PageHero>

      <section>
        <div className="wrap split">
          <div className="prose">
            <div className="eyebrow">Our story</div>
            <h2>Made in Sialkot, used worldwide</h2>
            <p>SurgiCore International was founded in <Ph>20XX</Ph> by <Ph>founder name</Ph> in <Ph>Sialkot, Pakistan</Ph>, a city known worldwide for surgical instrument manufacturing. <Ph>Add 2–3 sentences about how the company started and what makes it different.</Ph></p>
            <p>Our team of <Ph>XX</Ph> craftsmen and quality inspectors produces instruments for surgery, dentistry, veterinary care and personal grooming. Buyers deal directly with the factory, not a middleman.</p>
          </div>
          {SCENES.about && (
            <div>
              <div className="split-img"><Image src={SCENES.about.src} alt="Surgical instruments laid out for use" fill sizes="(max-width:960px) 100vw, 560px" /></div>
              <p className="credit">Example photo. Replace with SurgiCore&apos;s own photos.</p>
            </div>
          )}
        </div>
        <div className="wrap">
          <div className="stats">
            <div className="stat"><b><Ph>20XX</Ph></b><span>Year founded</span></div>
            <div className="stat"><b><Ph>2,000+</Ph></b><span>Instrument patterns</span></div>
            <div className="stat"><b><Ph>40+</Ph></b><span>Countries supplied</span></div>
            <div className="stat"><b><Ph>XX</Ph></b><span>Skilled staff</span></div>
          </div>
        </div>
      </section>

      <section style={{ background: "var(--bg)" }}>
        <div className="wrap">
          <div className="eyebrow">Manufacturing</div>
          <h2>How our instruments are made</h2>
          <div className="steps four">
            <div className="step"><div className="n">1</div><h3>Forging</h3><p>Stainless steel is drop-forged into shape.</p></div>
            <div className="step"><div className="n">2</div><h3>Machining</h3><p>Jaws, joints and serrations are milled and fitted by hand.</p></div>
            <div className="step"><div className="n">3</div><h3>Heat treatment</h3><p>Hardening and tempering for strength and a lasting edge.</p></div>
            <div className="step"><div className="n">4</div><h3>Finishing</h3><p>Polishing, passivation and laser-marking with your brand.</p></div>
          </div>
          <p className="hint" style={{ marginTop: 16 }}><Ph>Add real photos of the factory, machines and team here. Real photos build more trust than any text.</Ph></p>
        </div>
      </section>

      <section id="quality" style={{ background: "var(--navy)", color: "#fff" }}>
        <div className="wrap">
          <div className="eyebrow" style={{ color: "#7fd6de" }}>Quality &amp; certificates</div>
          <h2 style={{ color: "#fff" }}>Every batch inspected</h2>
          <p className="lead" style={{ color: "#c3d4e5" }}>We test hardness, sharpness, joint action and corrosion resistance before packing. Inspection reports and certificates are available on request.</p>
          <div className="certs">
            <div className="cert"><b><Ph>ISO 13485:2016</Ph></b><small>Certificate no. <Ph>XXXX</Ph></small></div>
            <div className="cert"><b><Ph>CE (EU MDR)</Ph></b><small>Class I instruments</small></div>
            <div className="cert"><b><Ph>FDA registered</Ph></b><small>Establishment no. <Ph>XXXX</Ph></small></div>
          </div>
          <p className="hint" style={{ marginTop: 16, color: "#a9c0d6" }}>List only certificates the company actually holds, each linked to its certificate PDF.</p>
        </div>
      </section>

      <CtaBand title="Interested in private label?" text="Send us your designs or samples and we'll quote for production with your branding." href="/contact" label="Contact our team" />
    </>
  );
}
