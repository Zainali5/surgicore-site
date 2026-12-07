"use client";

import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";

export type QuoteItem = { code: string; name: string; size: string; qty: number; note: string };

type QuoteCtx = {
  items: QuoteItem[];
  ready: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<QuoteItem, "note">) => void;
  update: (i: number, patch: Partial<QuoteItem>) => void;
  remove: (i: number) => void;
  clear: () => void;
};

const Ctx = createContext<QuoteCtx | null>(null);
const KEY = "surgicore-quote";

// Saved quote list lives in localStorage; this tiny store lets every component read it.
const listeners = new Set<() => void>();
let cache: QuoteItem[] | null = null;
function read(): QuoteItem[] {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { cache = []; }
  return cache!;
}
function write(next: QuoteItem[]) {
  cache = next;
  localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}
const EMPTY: QuoteItem[] = [];
const subscribe = (l: () => void) => {
  listeners.add(l);
  const onStorage = (e: StorageEvent) => { if (e.key === KEY) { cache = null; l(); } };
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(l); window.removeEventListener("storage", onStorage); };
};

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY);
  const ready = useSyncExternalStore(subscribe, () => true, () => false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const add = useCallback((item: Omit<QuoteItem, "note">) => {
    const cur = read();
    const i = cur.findIndex((x) => x.code === item.code && x.size === item.size);
    write(i >= 0 ? cur.map((x, k) => (k === i ? { ...x, qty: x.qty + item.qty } : x)) : [...cur, { ...item, note: "" }]);
  }, []);
  const update = useCallback((i: number, patch: Partial<QuoteItem>) => write(read().map((x, k) => (k === i ? { ...x, ...patch } : x))), []);
  const remove = useCallback((i: number) => write(read().filter((_, k) => k !== i)), []);
  const clear = useCallback(() => write([]), []);

  return <Ctx.Provider value={{ items, ready, open, setOpen, add, update, remove, clear }}>{children}<QuoteDrawer /></Ctx.Provider>;
}

export function useQuote() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useQuote must be used inside QuoteProvider");
  return c;
}

export function QuoteButton() {
  const { items, setOpen } = useQuote();
  return (
    <button className="btn btn-primary btn-sm quote-btn" onClick={() => setOpen(true)} aria-label={`Open quote list, ${items.length} items`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M9 5h11M9 12h11M9 19h11M4 5h.01M4 12h.01M4 19h.01" /></svg>
      Quote List
      {items.length > 0 && <span className="badge">{items.length}</span>}
    </button>
  );
}

export function AddToQuote({ code, name, sizes, withQty = false }: { code: string; name: string; sizes: string[]; withQty?: boolean }) {
  const { add, setOpen } = useQuote();
  const [size, setSize] = useState(sizes[0]);
  const [qty, setQty] = useState(withQty ? 50 : 10);
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    add({ code, name, size, qty: Math.max(1, qty || 1) });
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
    if (withQty) setOpen(true);
  };

  if (withQty) {
    return (
      <div className="buy">
        <div className="r">
          <div><label htmlFor={`size-${code}`}>Size</label>
            <select className="f" id={`size-${code}`} value={size} onChange={(e) => setSize(e.target.value)}>{sizes.map((s) => <option key={s}>{s}</option>)}</select></div>
          <div><label htmlFor={`qty-${code}`}>Quantity</label>
            <input id={`qty-${code}`} type="number" min={1} value={qty} onChange={(e) => setQty(+e.target.value)} /></div>
        </div>
        <button className="btn btn-primary btn-block" onClick={onAdd}>{added ? "✓ Added to your Quote List" : "+ Add to Quote List"}</button>
      </div>
    );
  }
  return (
    <div className="row">
      <select aria-label={`Size for ${name}`} value={size} onChange={(e) => setSize(e.target.value)}>{sizes.map((s) => <option key={s}>{s}</option>)}</select>
      <button className={`btn btn-outline btn-sm${added ? " added" : ""}`} onClick={onAdd}>{added ? "✓ Added" : "+ Add to Quote"}</button>
    </div>
  );
}

function QuoteDrawer() {
  const { items, open, setOpen, update, remove } = useQuote();
  return (
    <>
      <div className={`scrim${open ? " show" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`drawer${open ? " show" : ""}`} aria-label="Quote list" aria-hidden={!open} inert={!open}>
        <div className="drawer-head"><h3>Your Quote List</h3><button className="x" onClick={() => setOpen(false)} aria-label="Close">×</button></div>
        <div className="qbody">
          {items.length === 0 ? (
            <div className="qempty">Your Quote List is empty.<br /><Link href="/products" onClick={() => setOpen(false)}>Browse products</Link></div>
          ) : items.map((i, k) => (
            <div className="qitem" key={`${i.code}-${i.size}`}>
              <div className="top">
                <div><div className="code">{i.code} · {i.size}</div><b>{i.name}</b></div>
                <button className="rm" onClick={() => remove(k)}>Remove</button>
              </div>
              <div className="ctrl">
                <input type="number" min={1} value={i.qty} aria-label={`Quantity of ${i.name}`} onChange={(e) => update(k, { qty: Math.max(1, +e.target.value || 1) })} />
                <input placeholder="Note (finish, branding…)" value={i.note} aria-label={`Note for ${i.name}`} onChange={(e) => update(k, { note: e.target.value })} />
              </div>
            </div>
          ))}
        </div>
        <div className="qfoot">
          <p className="hint">No prices or payment here. We&apos;ll reply with a full quotation.</p>
          <Link className="btn btn-primary btn-block" href="/contact" onClick={() => setOpen(false)}>Request quotation</Link>
        </div>
      </aside>
    </>
  );
}
