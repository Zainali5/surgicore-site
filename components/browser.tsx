"use client";

import { useState } from "react";
import type { Product } from "@/lib/data";
import { ProductCard } from "./site";

/** Product grid with a search box. All products are already in the HTML for search engines. */
export function ProductBrowser({ products }: { products: Product[] }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const list = needle ? products.filter((p) => `${p.code} ${p.name}`.toLowerCase().includes(needle)) : products;
  return (
    <div>
      <div className="toolbar" style={{ marginTop: 0 }}>
        <input className="search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search by name or code…" aria-label="Search products" style={{ marginLeft: 0, maxWidth: "none" }} />
      </div>
      <div className="notice">Prices aren&apos;t shown online because they depend on quantity, finish and branding. Add items to your Quote List and we&apos;ll send a full quotation.</div>
      <p className="count" aria-live="polite">{list.length} instrument{list.length === 1 ? "" : "s"}</p>
      <div className="prod-grid three">
        {list.length ? list.map((p) => <ProductCard key={p.code} product={p} />) : <div className="empty">No instruments match your search.</div>}
      </div>
    </div>
  );
}
