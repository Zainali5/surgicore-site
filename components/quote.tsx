"use client";

import Image from "next/image";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { IconList } from "./icons";

/** One line in the visitor's Quote List: an instrument family plus their requirements. */
export type QuoteItem = { code: string; name: string; image: string; url: string; qty: number; note: string };

type QuoteCtx = {
  items: QuoteItem[];
  ready: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<QuoteItem, "qty" | "note">, qty?: number, note?: string) => void;
  has: (code: string) => boolean;
  update: (i: number, patch: Partial<QuoteItem>) => void;
  remove: (i: number) => void;
  clear: () => void;
};

const Ctx = createContext<QuoteCtx | null>(null);
const KEY = "surgicore-quote-v2";

// The list is kept in the visitor's browser (localStorage) until they send it.
const listeners = new Set<() => void>();
let cache: QuoteItem[] | null = null;
const EMPTY: QuoteItem[] = [];
function read(): QuoteItem[] {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { cache = []; }
  return cache!;
}
function write(next: QuoteItem[]) {
  cache = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage full or blocked */ }
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; l(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
}

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const add = useCallback((item: Omit<QuoteItem, "qty" | "note">, qty = 1, note = "") => {
    const cur = read();
    const i = cur.findIndex((x) => x.code === item.code);
    if (i >= 0) {
      write(cur.map((x, k) => (k === i ? { ...x, qty: x.qty + qty, note: note ? [x.note, note].filter(Boolean).join("; ") : x.note } : x)));
    } else {
      write([...cur, { ...item, qty, note }]);
    }
  }, []);
  const has = useCallback((code: string) => read().some((x) => x.code === code), []);
  const update = useCallback((i: number, patch: Partial<QuoteItem>) => write(read().map((x, k) => (k === i ? { ...x, ...patch } : x))), []);
  const remove = useCallback((i: number) => write(read().filter((_, k) => k !== i)), []);
  const clear = useCallback(() => write([]), []);

  return (
    <Ctx.Provider value={{ items, ready, open, setOpen, add, has, update, remove, clear }}>
      {children}
      <QuoteDrawer />
    </Ctx.Provider>
  );
}

export function useQuote() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQuote must be used inside QuoteProvider");
  return c;
}

export function QuoteButton() {
  const { items, setOpen } = useQuote();
  return (
    <button className="btn btn-primary btn-sm quote-btn" onClick={() => setOpen(true)} aria-label={`Open quote list (${items.length} items)`}>
      <IconList size={17} /><span className="lbl">Quote List</span><span className="badge">{items.length}</span>
    </button>
  );
}

type FamilyRef = { code: string; name: string; image: string; url: string };

/** Compact "Add to quote" button used on family cards. */
export function QuickAdd({ family }: { family: FamilyRef }) {
  const { add, items } = useQuote();
  const [flash, setFlash] = useState(false);
  const inList = items.some((x) => x.code === family.code);
  return (
    <button
      className={`btn btn-sm ${inList || flash ? "btn-outline added" : "btn-outline"}`}
      onClick={() => { add(family); setFlash(true); setTimeout(() => setFlash(false), 1200); }}
      aria-label={`Add ${family.name} to quote list`}
    >
      {flash ? "✓ Added" : inList ? "✓ In list" : "+ Quote"}
    </button>
  );
}

/** Full request box on a family page: quantity + requirements. */
export function AddToQuoteBox({ family }: { family: FamilyRef }) {
  const { add, setOpen } = useQuote();
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");
  return (
    <form className="buy" onSubmit={(e) => { e.preventDefault(); add(family, Math.max(1, qty || 1), note.trim()); setNote(""); setOpen(true); }}>
      <div className="r">
        <div><label htmlFor="qty">Quantity</label><input id="qty" type="number" min={1} value={qty} onChange={(e) => setQty(+e.target.value)} /></div>
        <div><label htmlFor="req">Your requirements</label><input id="req" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Model, size, material, finish, branding…" /></div>
      </div>
      <button className="btn btn-primary btn-block" type="submit"><IconList size={17} /> Add to Quote List</button>
      <span className="hint">No payment is taken. Specifications, pricing, availability and delivery are confirmed in your quotation.</span>
    </form>
  );
}

function QuoteDrawer() {
  const { items, open, setOpen, update, remove } = useQuote();
  return (
    <>
      <div className={`scrim${open ? " show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? " show" : ""}`} aria-label="Quote list" aria-hidden={!open} inert={!open}>
        <div className="drawer-head">
          <h3>Your Quote List <span className="muted" style={{ fontWeight: 500, fontSize: ".9rem" }}>({items.length})</span></h3>
          <button className="x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>
        <div className="qbody">
          {items.length === 0 ? (
            <div className="qempty">
              <p>Your Quote List is empty.</p>
              <Link className="btn btn-outline btn-sm" href="/products" onClick={() => setOpen(false)}>Browse instruments</Link>
            </div>
          ) : items.map((i, k) => (
            <div className="qitem" key={i.code}>
              <Link href={i.url} className="thumb" onClick={() => setOpen(false)}><Image src={i.image} alt="" fill sizes="64px" /></Link>
              <div>
                <div className="top">
                  <div><span className="code-tag">{i.code}</span><br /><b>{i.name}</b></div>
                  <button className="rm" onClick={() => remove(k)}>Remove</button>
                </div>
                <div className="ctrl">
                  <input type="number" min={1} value={i.qty} aria-label={`Quantity for ${i.name}`} onChange={(e) => update(k, { qty: Math.max(1, +e.target.value || 1) })} />
                  <input value={i.note} placeholder="Model, size, finish…" aria-label={`Requirements for ${i.name}`} onChange={(e) => update(k, { note: e.target.value })} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="qfoot">
          <Link className={`btn btn-primary btn-block${items.length ? "" : " disabled"}`} href="/contact#enquiry" onClick={() => setOpen(false)}>Request a quotation</Link>
          <span className="hint" style={{ textAlign: "center" }}>No payment is taken. Our team confirms everything in writing.</span>
        </div>
      </aside>
    </>
  );
}
