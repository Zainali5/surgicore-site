import Image from "next/image";
import Link from "next/link";
import { CATEGORIES, IS_LIVE, SITE, getCategory, productUrl, waLink, type Product } from "@/lib/data";
import { categoryImage, productImage } from "@/lib/images";
import { AddToQuote, QuoteButton } from "./quote";
import { NavLinks } from "./nav";

/** Highlights details SurgiCore still has to fill in. */
export function Ph({ children }: { children: React.ReactNode }) {
  return <span className="ph" title="Placeholder: replace with the real detail">{children}</span>;
}

export function ConceptBanner() {
  if (IS_LIVE) return null;
  return (
    <div className="concept"><div className="wrap">
      <span><b>Concept redesign. This is not the official SurgiCore website.</b> Highlighted text like <Ph>this</Ph> is a placeholder for real details. Products are examples.</span>
    </div></div>
  );
}

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="SurgiCore International home">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="9" fill="#12304f" /><path d="M12 27c4 0 6-2 8-7s4-7 8-7" stroke="#5fd0d9" strokeWidth="3" fill="none" strokeLinecap="round" /><circle cx="12" cy="27" r="3" fill="#fff" /><circle cx="28" cy="13" r="3" fill="#fff" /></svg>
      <span>SurgiCore<small>INTERNATIONAL</small></span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="topbar"><div className="wrap">
        <span className="hide-md">Manufacturer &amp; exporter of surgical instruments · Worldwide shipping</span>
        <span><a href={`tel:${SITE.phoneLink}`}>{SITE.phone}</a> &nbsp;·&nbsp; <Ph>{SITE.email}</Ph></span>
      </div></div>
      <div className="wrap nav">
        <Logo />
        <NavLinks />
        <div className="nav-right">
          <Link className="btn btn-outline btn-sm hide-sm" href="/#catalogue">Catalogue (PDF)</Link>
          <QuoteButton />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer"><div className="wrap">
      <div className="foot">
        <div>
          <h4>SurgiCore International</h4>
          <p>Manufacturer and exporter of surgical, dental, veterinary and beauty instruments.</p>
          <p><a href={`tel:${SITE.phoneLink}`}>{SITE.phone}</a><br /><Ph>{SITE.email}</Ph><br /><Ph>{SITE.address}</Ph></p>
        </div>
        <div><h4>Products</h4><ul>
          {CATEGORIES.slice(0, 6).map((c) => <li key={c.slug}><Link href={`/products/${c.slug}`}>{c.short}</Link></li>)}
          <li><Link href="/products">All products →</Link></li>
        </ul></div>
        <div><h4>Company</h4><ul>
          <li><Link href="/about">About us</Link></li>
          <li><Link href="/about#quality">Quality &amp; certificates</Link></li>
          <li><Link href="/#catalogue">Catalogue</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul></div>
        <div><h4>Ordering</h4><ul>
          <li><Link href="/how-to-order">How to order</Link></li>
          <li><Link href="/how-to-order#shipping">Shipping &amp; payment</Link></li>
          <li><Link href="/how-to-order#faq">FAQs</Link></li>
          <li><Link href="/credits">Photo credits</Link></li>
        </ul></div>
      </div>
      {/* No public admin / "owner sign in" link: the login page should not be advertised. */}
      <div className="foot-bottom">
        <span>© 2026 SurgiCore International. All rights reserved.</span>
        <span><Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link></span>
      </div>
    </div></footer>
  );
}

export function WhatsAppFab() {
  return (
    <a className="wa" href={waLink("Hello SurgiCore, I'd like a quotation.")} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
      <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" /></svg>
    </a>
  );
}

export function ProductPhoto({ product, sizes, priority = false, large = false }: { product: Product; sizes: string; priority?: boolean; large?: boolean }) {
  const img = productImage(product);
  return (
    <div className={`photo${img?.contain ? " contain" : ""}${large ? " large" : ""}`}>
      {img ? (
        <Image src={img.src} alt={product.name} fill sizes={sizes} priority={priority} />
      ) : (
        <span className="nophoto">Product photo</span>
      )}
      {img?.example && <span className="tag">Example photo</span>}
    </div>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const cat = getCategory(product.category)!;
  return (
    <article className="prod">
      <Link href={productUrl(product)} aria-label={product.name} tabIndex={-1}>
        <ProductPhoto product={product} sizes="(max-width:560px) 100vw, (max-width:960px) 50vw, 280px" />
      </Link>
      <div className="body">
        <div className="code">{product.code}</div>
        <h3><Link href={productUrl(product)}>{product.name}</Link></h3>
        <div className="spec">{cat.short} · Stainless steel</div>
        <AddToQuote code={product.code} name={product.name} sizes={product.sizes} />
      </div>
    </article>
  );
}

export function CategoryCard({ slug }: { slug: string }) {
  const c = getCategory(slug)!;
  const img = categoryImage(slug);
  return (
    <Link className="cat" href={`/products/${c.slug}`}>
      <div className="cat-img">{img && <Image src={img.src} alt="" fill sizes="(max-width:560px) 100vw, (max-width:960px) 50vw, 280px" />}</div>
      <div className="cat-body"><h3>{c.short}</h3><span>View range →</span></div>
    </Link>
  );
}

export function PageHero({ crumbs, title, children }: { crumbs: [string, string?][]; title: string; children?: React.ReactNode }) {
  return (
    <div className="page-hero"><div className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        {crumbs.map(([label, href], i) => (
          <span key={label}>{i > 0 && " / "}{href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}</span>
        ))}
      </nav>
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div></div>
  );
}

export function CtaBand({ title, text, href, label }: { title: string; text: React.ReactNode; href: string; label: string }) {
  return (
    <div className="cta-band"><div className="wrap">
      <div><h2>{title}</h2><p>{text}</p></div>
      <Link className="btn" href={href}>{label}</Link>
    </div></div>
  );
}
