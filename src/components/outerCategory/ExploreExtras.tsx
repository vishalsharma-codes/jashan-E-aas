// src/components/outerCategory/ExploreExtras.tsx
// CategoryDrawer (desktop side drawer / mobile bottom sheet) + CategorySearch (top search bar)
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight, Search, X } from "lucide-react";
import { CATEGORIES, type TaxCategory, type TaxFormat } from "@/lib/eventTaxonomy";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const ACCENT = "#b0546b";

/* ---------------- drawer ---------------- */
export function CategoryDrawer({ cat, open, onClose, startFormat }: {
  cat: TaxCategory; open: boolean; onClose: () => void; startFormat?: string | null;
}) {
  const navigate = useNavigate();
  const [fmt, setFmt] = useState<TaxFormat | null>(null);

  // reset (or jump straight to a format coming from the search bar) whenever it opens
  useEffect(() => {
    if (!open) return;
    setFmt(cat.formats.find((f) => f.id === startFormat) ?? null);
  }, [open, cat, startFormat]);

  const toFlow = (f: TaxFormat, variant?: string) =>
    navigate(`/events/${cat.slug}/${f.id}/${variant ? slug(variant) : "all"}/functions`);

  const pickFormat = (f: TaxFormat) => (f.variants.length ? setFmt(f) : toFlow(f));

  return (
    <>
      <div onClick={onClose} aria-hidden="true"
        className={`fixed inset-0 z-40 bg-[#24141c]/40 transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <aside role="dialog" aria-label={`Explore ${cat.shortName}`} aria-hidden={!open}
        className={`fixed z-50 flex flex-col bg-white text-[#4a3a40] shadow-2xl transition-transform duration-300
          max-md:inset-x-0 max-md:bottom-0 max-md:max-h-[78vh] max-md:rounded-t-3xl ${open ? "max-md:translate-y-0" : "max-md:translate-y-full"}
          md:inset-y-0 md:right-0 md:w-[420px] ${open ? "md:translate-x-0" : "md:translate-x-full"}`}>
        <div className="relative border-b border-[#b0546b]/20 px-6 pb-3 pt-5">
          <div className="mx-auto mb-3 h-1 w-11 rounded bg-[#b0546b]/30 md:hidden" />
          <button onClick={onClose} aria-label="Close"
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#b0546b]/30"><X size={16} /></button>
          <h2 className="font-serif text-2xl font-bold">Explore {cat.shortName}</h2>
          <p className="text-sm text-[#8c7a80]">{fmt ? `${fmt.name}: choose a variant` : `${cat.formats.length} formats. Pick one to continue.`}</p>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {fmt && (
            <button onClick={() => setFmt(null)} className="mb-3 flex items-center gap-1 text-sm font-semibold" style={{ color: ACCENT }}>
              <ChevronLeft size={16} /> All formats
            </button>
          )}
          {(((fmt ? fmt.variants : cat.formats)) as (string | TaxFormat)[]).map((x) => {
            const name = typeof x === "string" ? x : x.name;
            return (
              <button key={name}
                onClick={() => (typeof x === "string" ? toFlow(fmt!, x) : pickFormat(x))}
                className="mb-2 flex w-full items-center justify-between rounded-2xl border border-[#b0546b]/25 bg-[#fdf1ec] px-4 py-3 text-left font-medium transition hover:border-[#b0546b]">
                {name}<ChevronRight size={16} style={{ color: ACCENT }} />
              </button>
            );
          })}
        </div>

        <div className="border-t border-[#b0546b]/20 p-4">
          <button onClick={() => navigate(`/events/${cat.slug}`)}
            className="h-11 w-full rounded-xl text-sm font-semibold text-white" style={{ background: ACCENT }}>
            Open full page for {cat.shortName}
          </button>
        </div>
      </aside>
    </>
  );
}

/* ---------------- search bar ---------------- */
export function CategorySearch({ onPick }: { onPick: (categoryIndex: number, formatId?: string) => void }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return [];
    const out: { i: number; fmt?: string; text: string; sub: string }[] = [];
    CATEGORIES.forEach((c, i) => {
      if (c.name.toLowerCase().includes(s) || c.shortName.toLowerCase().includes(s)) out.push({ i, text: c.name, sub: "Category" });
      c.formats.forEach((f) => {
        if (f.name.toLowerCase().includes(s) || f.variants.some((v) => v.toLowerCase().includes(s))) out.push({ i, fmt: f.id, text: f.name, sub: c.shortName });
      });
    });
    return out.slice(0, 8);
  }, [q]);

  return (
    <div className="relative mx-auto mt-3 w-full max-w-md px-5">
      <Search size={16} className="absolute left-8 top-3.5 text-[#8c7a80]" />
      <input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search categories"
        placeholder='Search events, like "birthday" or "hackathon"'
        className="h-11 w-full rounded-full border border-[#b0546b]/30 bg-white pl-10 pr-4 text-sm outline-none focus:border-[#b0546b]" />
      {q.trim() && (
        <div className="absolute inset-x-5 top-12 z-30 overflow-hidden rounded-2xl border border-[#b0546b]/25 bg-white shadow-xl">
          {hits.length ? hits.map((h, k) => (
            <button key={k} onClick={() => { onPick(h.i, h.fmt); setQ(""); }}
              className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm hover:bg-[#fdf1ec]">
              {h.text}<span className="text-xs text-[#8c7a80]">{h.sub}</span>
            </button>
          )) : <p className="px-4 py-3 text-sm text-[#8c7a80]">No match. Try "wedding" or "yoga".</p>}
        </div>
      )}
    </div>
  );
}