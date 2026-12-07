"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { DEPARTMENTS, FAMILIES, SITE, deptByCode, familiesIn, familyImage, familyUrl, waLink } from "@/lib/data";
import { IconArrow, IconChevron, IconGrid, IconMail, IconMenu, IconPhone, IconSearch, IconWhatsApp } from "./icons";
import { QuoteButton } from "./quote";

const LINKS: [string, string][] = [
  ["/catalogue", "Catalogue"],
  ["/how-to-order", "How to order"],
  ["/about", "About"],
  ["/faqs", "FAQs"],
  ["/contact", "Contact"],
];

const isActive = (path: string, href: string) => path === href || path.startsWith(href + "/");

export function Header() {
  const path = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState(false);

  // Close menus when the page changes.
  const [lastPath, setLastPath] = useState(path);
  if (path !== lastPath) { setLastPath(path); setMegaOpen(false); setMobile(false); setSearch(false); }

  // Ctrl/⌘ + K opens search.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setSearch(true); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <span className="tag">Manufacturer and global supplier of surgical, dental &amp; veterinary instruments</span>
          <span className="contacts">
            <a href={`mailto:${SITE.email}`} className="hide-xs"><IconMail size={14} />{SITE.email}</a>
            <a href={`tel:${SITE.phoneLink}`}><IconPhone size={14} />{SITE.phone}</a>
            <a href={waLink()} target="_blank" rel="noopener"><IconWhatsApp size={14} />WhatsApp</a>
          </span>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap nav">
          <button className="icon-btn burger" onClick={() => setMobile(true)} aria-label="Open menu"><IconMenu /></button>
          <Link href="/" className="logo" aria-label="SurgiCore International home">
            <Image src="/images/logo-dark.png" alt="SurgiCore International" width={125} height={44} priority />
          </Link>
          <nav className="menu" aria-label="Main">
            <div className={`mm${megaOpen ? " open" : ""}${isActive(path, "/products") ? " active" : ""}`} onMouseLeave={() => setMegaOpen(false)}>
              <button aria-expanded={megaOpen} onClick={() => setMegaOpen((v) => !v)}>Products <IconChevron size={15} /></button>
              <div className="mega">
                <div className="wrap">
                  {DEPARTMENTS.map((d) => (
                    <div key={d.code}>
                      <h4><Link href={`/products/${d.slug}`}>{d.short}</Link></h4>
                      <ul>{familiesIn(d.code).map((f) => <li key={f.code}><Link href={familyUrl(f)}>{f.name}</Link></li>)}</ul>
                    </div>
                  ))}
                  <div className="all">
                    <span className="muted">{FAMILIES.length} instrument families across {DEPARTMENTS.length} departments</span>
                    <span style={{ display: "flex", gap: 10 }}>
                      <Link className="btn btn-outline btn-sm" href="/catalogue">Download catalogue</Link>
                      <Link className="btn btn-navy btn-sm" href="/products"><IconGrid size={16} /> View all instruments</Link>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {LINKS.map(([href, label]) => (
              <Link key={href} href={href} className={isActive(path, href) ? "active" : undefined} aria-current={isActive(path, href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="nav-right">
            <button className="icon-btn" onClick={() => setSearch(true)} aria-label="Search instruments">
              <IconSearch /><span className="search-label">Search</span> <kbd className="search-label">⌘K</kbd>
            </button>
            <QuoteButton />
          </div>
        </div>
      </header>
      <MobileNav open={mobile} onClose={() => setMobile(false)} />
      <SearchPalette open={search} onClose={() => setSearch(false)} />
    </>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <div className={`mnav${open ? " show" : ""}`} aria-hidden={!open} inert={!open}>
      <div className="scrim" onClick={onClose} />
      <nav className="panel" aria-label="Mobile">
        <div className="top">
          <Image src="/images/logo-dark.png" alt="SurgiCore International" width={110} height={39} />
          <button className="x" onClick={onClose} aria-label="Close menu">×</button>
        </div>
        <Link href="/products">All instruments</Link>
        {DEPARTMENTS.map((d) => (
          <details key={d.code}>
            <summary>{d.short}</summary>
            <Link href={`/products/${d.slug}`}>All {d.short.toLowerCase()} →</Link>
            {familiesIn(d.code).map((f) => <Link key={f.code} href={familyUrl(f)}>{f.name}</Link>)}
          </details>
        ))}
        {LINKS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        <div style={{ display: "grid", gap: 10, marginTop: 22 }}>
          <a className="btn btn-wa" href={waLink()} target="_blank" rel="noopener"><IconWhatsApp /> WhatsApp us</a>
          <a className="btn btn-outline" href={`mailto:${SITE.email}`}><IconMail /> Email us</a>
        </div>
      </nav>
    </div>
  );
}

type Hit = { href: string; title: string; sub: string; code: string; image?: string };

function SearchPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  return open ? <Palette onClose={onClose} /> : null;
}

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const all = useMemo<Hit[]>(() => [
    ...DEPARTMENTS.map((d) => ({ href: `/products/${d.slug}`, title: d.name, sub: `Department · ${familiesIn(d.code).length} families`, code: d.code })),
    ...FAMILIES.map((f) => ({ href: familyUrl(f), title: f.name, sub: deptByCode(f.dept).name, code: f.code, image: familyImage(f) })),
  ], []);

  const hits = useMemo(() => {
    const n = q.trim().toLowerCase();
    if (!n) return all.filter((h) => h.image).slice(0, 8);
    const words = n.split(/\s+/);
    return all.filter((h) => words.every((w) => `${h.title} ${h.sub} ${h.code}`.toLowerCase().includes(w))).slice(0, 12);
  }, [q, all]);

  const go = (h?: Hit) => { if (h) { router.push(h.href); onClose(); } };

  return (
    <div className="palette show" role="dialog" aria-modal="true" aria-label="Search instruments" onClick={onClose}>
      <div className="box" onClick={(e) => e.stopPropagation()}>
        <input
          autoFocus value={q} placeholder="Search by instrument name or code (e.g. SUB-0002)…" aria-label="Search"
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
            if (e.key === "Enter") go(hits[sel]);
            if (e.key === "Escape") onClose();
          }}
        />
        <ul>
          {hits.length === 0 && <li className="empty">No instruments match “{q}”. Try another name or code, or <Link href="/contact" onClick={onClose}>ask our team</Link>.</li>}
          {hits.map((h, i) => (
            <li key={h.href}>
              <Link href={h.href} className={i === sel ? "sel" : undefined} onClick={onClose} onMouseEnter={() => setSel(i)}>
                <span className="pi">{h.image ? <Image src={h.image} alt="" fill sizes="44px" /> : <IconGrid />}</span>
                <span><b>{h.title}</b><small>{h.sub}</small></span>
                <span className="code-tag grey">{h.code}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="foot"><span>↑↓ to move · Enter to open · Esc to close</span><Link href="/products" onClick={onClose}>All instruments <IconArrow size={12} /></Link></div>
      </div>
    </div>
  );
}

/** Large search box in the home hero that opens the search palette. */
export function HeroSearch() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="hero-search" onClick={() => setOpen(true)} aria-label="Search instruments">
        <IconSearch size={20} /><span>Search instruments or codes…</span>
        <span className="btn btn-primary btn-sm" style={{ flex: "none" }}>Search</span>
      </button>
      <SearchPalette open={open} onClose={() => setOpen(false)} />
    </>
  );
}
