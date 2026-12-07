"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  ["/products", "Products"],
  ["/how-to-order", "How to order"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

export function NavLinks() {
  const path = usePathname();
  return (
    <nav className="menu" aria-label="Main">
      {LINKS.map(([href, label]) => {
        const active = path === href || path.startsWith(href + "/");
        return <Link key={href} href={href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>{label}</Link>;
      })}
    </nav>
  );
}
