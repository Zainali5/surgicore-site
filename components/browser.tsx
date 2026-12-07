"use client";

import { useState } from "react";
import type { Family } from "@/lib/data";
import { FamilyCard } from "./site";

/** Family grid with instant search by name or code. Every card is server-rendered for search engines. */
export function FamilyBrowser({ families }: { families: Family[] }) {
  const [q, setQ] = useState("");
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = words.length ? families.filter((f) => words.every((w) => `${f.code} ${f.dept} ${f.name} ${f.summary}`.toLowerCase().includes(w))) : families;
  return (
    <div>
      <div className="toolbar">
        <input className="search-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by instrument name or code…" aria-label="Filter instruments" />
      </div>
      <p className="count" aria-live="polite">Showing {list.length} of {families.length} instrument families</p>
      <div className="fam-grid three">
        {list.length ? list.map((f, i) => <FamilyCard key={f.code} family={f} priority={i < 3} />) : <div className="empty">No instruments match your search. Try a different name or code, or contact our team.</div>}
      </div>
    </div>
  );
}
