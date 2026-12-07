import Image from "next/image";
import Link from "next/link";
import { DEPARTMENTS, SITE, familiesIn, familyImage, familyUrl, waLink, type Department, type Family } from "@/lib/data";
import { IconArrow, IconMail, IconPhone, IconWhatsApp } from "./icons";
import { QuickAdd } from "./quote";

export function FamilyCard({ family, priority = false }: { family: Family; priority?: boolean }) {
  const ref = { code: family.code, name: family.name, image: familyImage(family), url: familyUrl(family) };
  return (
    <article className="fam">
      <Link href={ref.url} className="pic" tabIndex={-1} aria-hidden="true">
        <Image src={ref.image} alt="" fill sizes="(max-width:560px) 50vw, (max-width:1100px) 33vw, 290px" priority={priority} />
      </Link>
      <div className="body">
        <div className="codes"><span className="code-tag">{family.code}</span><span className="code-tag grey">{family.dept}</span></div>
        <h3><Link href={ref.url}>{family.name}</Link></h3>
        <p>{family.summary}</p>
        <div className="actions">
          <Link className="btn btn-navy btn-sm" href={ref.url}>View details</Link>
          <QuickAdd family={ref} />
        </div>
      </div>
    </article>
  );
}

export function DeptCard({ dept }: { dept: Department }) {
  const n = familiesIn(dept.code).length;
  return (
    <Link className="dept" href={`/products/${dept.slug}`}>
      <Image src={dept.image} alt="" fill sizes="(max-width:560px) 100vw, (max-width:1100px) 33vw, 300px" />
      <div className="body">
        <div className="code">{dept.code} · {n} FAMILIES</div>
        <h3>{dept.name}</h3>
        <p>{dept.audience}</p>
        <span className="more">Explore range <IconArrow size={16} /></span>
      </div>
    </Link>
  );
}

export function PageHero({ crumbs, title, image, children }: { crumbs: [string, string?][]; title: string; image?: string; children?: React.ReactNode }) {
  return (
    <div className="page-hero">
      {image && <div className="bgimg"><Image src={image} alt="" fill priority sizes="100vw" /></div>}
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          {crumbs.map(([label, href], i) => (
            <span key={label}>{i > 0 && <span className="sep">/ </span>}{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</span>
          ))}
        </nav>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

export function Cta({ title = "Discuss your instrument requirements", text = "Send instrument names or codes, preferred sizes and quantities. Our team will confirm specifications and availability." }: { title?: string; text?: string }) {
  return (
    <section className="cta">
      <div className="wrap">
        <div><h2>{title}</h2><p>{text}</p></div>
        <div className="btns">
          <Link className="btn btn-white" href="/contact#enquiry">Request a quotation</Link>
          <a className="btn btn-ghost" href={waLink("Hello SurgiCore, I'd like to discuss my instrument requirements.")} target="_blank" rel="noopener"><IconWhatsApp /> WhatsApp</a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot">
          <div>
            <Image src="/images/logo-light.png" alt="SurgiCore International" width={130} height={46} />
            <p>{SITE.tagline}</p>
            <p>Browse the catalogue, then send your requirements for a tailored quotation.</p>
          </div>
          <div>
            <h4>Departments</h4>
            <ul>{DEPARTMENTS.slice(0, 4).map((d) => <li key={d.code}><Link href={`/products/${d.slug}`}>{d.short}</Link></li>)}</ul>
          </div>
          <div>
            <h4>&nbsp;</h4>
            <ul>{DEPARTMENTS.slice(4).map((d) => <li key={d.code}><Link href={`/products/${d.slug}`}>{d.short}</Link></li>)}</ul>
          </div>
          <div>
            <h4>Help &amp; ordering</h4>
            <ul>
              <li><Link href="/how-to-order">How to order</Link></li>
              <li><Link href="/catalogue">Catalogue (PDF)</Link></li>
              <li><Link href="/delivery">Delivery</Link></li>
              <li><Link href="/returns">Returns &amp; support</Link></li>
              <li><Link href="/faqs">FAQs</Link></li>
              <li><Link href="/about">About us</Link></li>
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href={`mailto:${SITE.email}`} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><IconMail size={15} />{SITE.email}</a></li>
              <li><a href={`tel:${SITE.phoneLink}`} style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><IconPhone size={15} />{SITE.phone}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><IconWhatsApp size={15} />WhatsApp</a></li>
            </ul>
            <Link className="btn btn-primary btn-sm" href="/contact#enquiry" style={{ marginTop: 14 }}>Request a quotation</Link>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 SurgiCore International. All rights reserved.</span>
          <nav aria-label="Legal"><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms</Link><Link href="/delivery">Delivery</Link><Link href="/returns">Returns</Link></nav>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="wa-fab" href={waLink("Hello SurgiCore, I'd like to discuss my instrument requirements.")} target="_blank" rel="noopener" aria-label="Chat with SurgiCore on WhatsApp">
      <span style={{ color: "#fff" }}><IconWhatsApp size={30} /></span>
    </a>
  );
}

