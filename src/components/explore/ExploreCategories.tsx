import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CATEGORIES } from "@/lib/eventTaxonomy";
import { categoryImages } from "./categoryImages";
import MandalaBackground from "./MandalaBackground";
import { CategoryDrawer, CategorySearch } from "@/components/outerCategory/ExploreExtras";

const N = CATEGORIES.length;
const SZ = [104, 82, 72, 68, 68]; // selected, neighbour, next, rest
const ACCENT = "#b0546b";
const INK = "#4a3a40";

const wrap = (d: number) => ((((d + N / 2) % N) + N) % N) - N / 2;
const pad = (i: number) => String(i + 1).padStart(2, "0");

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== "undefined" && window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, [query]);
  return match;
}

/** Full-screen "Explore Event Categories": invisible-ellipse ring of 20 circles + 3D carousel. Route: /categories */
export default function ExploreCategories() {
  const navigate = useNavigate();
  const wide = useMedia("(min-width: 900px)");
  const reduce = useMedia("(prefers-reduced-motion: reduce)");

  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1200, h: 680 });
  const [cur, setCur] = useState(0); // selected category
  const [drawer, setDrawer] = useState<{ index: number; formatId?: string } | null>(null);
  const [a, setA] = useState(0); // animated ring position (float)
  const curRef = useRef(0);
  const aRef = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);

  const go = useCallback(
    (target: number) => {
      const i = ((target % N) + N) % N;
      curRef.current = i;
      setCur(i);

      const from = aRef.current;
      const to = from + wrap(i - from); // shortest path
      cancelAnimationFrame(raf.current);

      if (reduce) {
        aRef.current = to;
        setA(to);
        return;
      }
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / 700);
        const k = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease-in-out
        const v = from + (to - from) * k;
        aRef.current = v;
        setA(v);
        if (p < 1) raf.current = requestAnimationFrame(step);
      };
      raf.current = requestAnimationFrame(step);
    },
    [reduce],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(curRef.current + 1);
      if (e.key === "ArrowLeft") go(curRef.current - 1);
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go]);

  const close = () => (window.history.length > 1 ? navigate(-1) : navigate("/"));
  const open = (slug: string) => {
    const index = CATEGORIES.findIndex((category) => category.slug === slug);
    if (index >= 0) { go(index); setDrawer({ index }); }
  };

  /* ring geometry (px) */
  const { w, h } = size;
  const cx = w / 2;
  const cy = h / 2 + 14;
  const rx = w / 2 - 70;
  const ry = h / 2 - 84;

  const circleBg = (img: string, on: boolean) =>
    on ? ACCENT : img ? `url("${img}") center/cover` : "radial-gradient(circle at 35% 25%,#fffdfb,#f1e2dc)";

  return (
    <div className="relative min-h-screen" style={{ color: INK }}>
      <MandalaBackground />
      <Navbar />

      <div className="relative pt-24">
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-[1260px] items-center gap-3 px-5 text-sm text-[#8c7a80]">
          <button
            type="button"
            onClick={close}
            aria-label="Back"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#b0546b]/30 bg-white/80 text-[#4a3a40] transition hover:bg-white"
          >
            <ChevronLeft size={18} />
          </button>
          <Link to="/" className="hover:text-[#b0546b]">Home</Link>
          <span>/</span>
          <span className="font-medium text-[#4a3a40]">Categories</span>
        </nav>

        <header className="px-5 pb-2 pt-4 text-center">
          <h1 className="font-serif text-[28px] font-bold md:text-[40px]">Explore Event Categories</h1>
          <p className="mt-1 text-[15px] text-[#8c7a80]">Discover, plan and celebrate every occasion</p>
        </header>

        <div className="mx-auto flex max-w-[1260px] flex-wrap items-center justify-center gap-3 px-4">
          <CategorySearch onPick={(index, formatId) => { go(index); setDrawer({ index, formatId }); }} />
          {wide && <button type="button" onClick={() => navigate("/explore-3d")}
            className="mt-3 h-11 rounded-full border border-[#b0546b]/35 bg-white px-5 text-sm font-semibold text-[#b0546b] hover:bg-[#fdf1ec]">
            Explore in 3D
          </button>}
        </div>

        {/* stage */}
        <main
          ref={stageRef}
          className="relative mx-auto w-full max-w-[1260px] h-[560px] min-[900px]:h-[clamp(600px,calc(100vh-220px),720px)]"
        >
          {/* ring (desktop only) */}
          {wide && (
            <div className="pointer-events-none absolute inset-0">
              {CATEGORIES.map((c, i) => {
                const d = wrap(i - a);
                const ad = Math.abs(d);
                const t = -Math.PI / 2 + (d * 2 * Math.PI) / N;
                const k = Math.min(3.999, ad);
                const f = Math.floor(k);
                const sz = SZ[f] + (SZ[f + 1] - SZ[f]) * (k - f);
                const x = cx + rx * Math.cos(t);
                const y = cy + ry * Math.sin(t);
                const nx = Math.cos(t) / rx;
                const ny = Math.sin(t) / ry;
                const m = Math.hypot(nx, ny) || 1;
                const off = sz / 2 + 18;
                const on = i === cur;
                const img = categoryImages[c.slug];

                return (
                  <div key={c.id}>
                    <button
                      type="button"
                      title={c.name}
                      aria-label={c.name}
                      aria-current={on || undefined}
                      onClick={() => go(i)}
                      className="pointer-events-auto absolute left-0 top-0 -ml-[50px] -mt-[50px] flex h-[100px] w-[100px] items-center justify-center rounded-full border-2 p-0 font-serif text-[15px] font-semibold will-change-transform focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#b0546b]"
                      style={{
                        transform: `translate(${x}px,${y}px) scale(${sz / 100})`,
                        zIndex: Math.round(sz),
                        background: circleBg(img, on),
                        color: on ? "#fff" : ACCENT,
                        borderColor: on ? ACCENT : "#fff",
                        boxShadow: on ? "0 8px 22px rgba(176,84,107,.33)" : "0 6px 16px rgba(176,84,107,.13)",
                      }}
                    >
                      {(!img || on) && pad(i)}
                    </button>
                    <div
                      aria-hidden="true"
                      className="absolute left-0 top-0 w-[120px] text-center text-[11px] font-semibold leading-[1.2]"
                      style={{
                        transform: `translate(${x - 60 + (nx / m) * off}px,${y - 8 + (ny / m) * off}px)`,
                        opacity: ad <= 2 ? 1 : ad >= 3 ? 0 : 3 - ad,
                        textShadow: "0 1px 6px #fff",
                      }}
                    >
                      {c.shortName}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* arrows */}
          {(["prev", "next"] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              aria-label={dir === "prev" ? "Previous category" : "Next category"}
              onClick={() => go(curRef.current + (dir === "prev" ? -1 : 1))}
              className={`absolute top-[51%] z-20 -mt-[22px] flex h-11 w-11 items-center justify-center rounded-full border border-[#b0546b]/30 bg-white/90 transition hover:bg-white ${
                dir === "prev" ? "left-3 min-[900px]:left-[19%]" : "right-3 min-[900px]:right-[19%]"
              }`}
            >
              {dir === "prev" ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
          ))}

          {/* 3D carousel */}
          <div className="absolute left-1/2 top-[51%] h-0 w-0" style={{ perspective: 1100 }}>
            <div
              className="absolute -left-[260px] top-[140px] h-[70px] w-[520px] rounded-full blur-[6px]"
              style={{ background: "radial-gradient(closest-side, rgba(176,84,107,.19), transparent)" }}
            />
            {CATEGORIES.map((c, i) => {
              const d = wrap(i - cur);
              const ad = Math.abs(d);
              const on = d === 0;
              const img = categoryImages[c.slug];
              const hidden = ad > 3;
              const transform = hidden
                ? `translateX(${d * 40}px) scale(.4)`
                : `translateX(${d * (d ? 118 : 0) + (d ? Math.sign(d) * 40 : 0)}px) translateZ(${-ad * 70}px) rotateY(${-d * 32}deg) scale(${d ? 0.78 : 1.04})`;

              return (
                <div
                  key={c.id}
                  role="button"
                  tabIndex={hidden ? -1 : 0}
                  aria-hidden={hidden || undefined}
                  aria-label={on ? `${c.name} (selected)` : c.name}
                  onClick={() => (on ? open(c.slug) : go(i))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      on ? open(c.slug) : go(i);
                    }
                  }}
                  className={`absolute -left-[115px] -top-[170px] h-[330px] w-[230px] cursor-pointer overflow-hidden rounded-[18px] border-2 bg-white transition-[transform,opacity,box-shadow] duration-[650ms] ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b0546b] ${
                    on ? "border-[#b0546b]" : "border-white"
                  }`}
                  style={{
                    transform,
                    opacity: hidden ? 0 : 1 - ad * 0.14,
                    pointerEvents: hidden ? "none" : "auto",
                    zIndex: 10 - ad,
                    boxShadow: on ? "0 22px 48px rgba(176,84,107,.25)" : "0 14px 30px rgba(176,84,107,.12)",
                  }}
                >
                  <div
                    className="absolute inset-0"
                    style={{
                      background: img
                        ? `url("${img}") center/cover`
                        : "radial-gradient(70% 45% at 50% 18%,#fff6f0,transparent 70%),linear-gradient(180deg,#f5e6de,#dcc3b9)",
                    }}
                  />
                  <div className="absolute inset-x-0 top-4 text-center font-serif text-[34px] leading-none text-white/90 [text-shadow:0_1px_8px_rgba(74,58,64,.35)]">
                    {pad(i)}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[rgba(74,58,64,.85)] via-[rgba(74,58,64,.55)] to-transparent px-4 pb-4 pt-12 text-center text-white">
                    <h3 className={`font-serif leading-tight ${on ? "text-[26px]" : "text-[22px]"}`}>{c.name}</h3>
                    {on && (
                      <div className="mt-2 flex flex-col items-center gap-2.5">
                        <p className="text-[11.5px] leading-[1.5] text-[#ffe9e4]">
                          {c.formats.slice(0, 4).map((f) => f.name).join(" · ")}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            open(c.slug);
                          }}
                          className="h-9 rounded-full bg-gradient-to-b from-[#bd6a7f] to-[#a6495f] px-6 text-[13px] font-semibold text-white"
                        >
                          Explore →
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </main>

        {/* mobile: scrollable circle row */}
        {!wide && (
          <div className="flex gap-3 overflow-x-auto px-4 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CATEGORIES.map((c, i) => {
              const on = i === cur;
              const img = categoryImages[c.slug];
              return (
                <button
                  key={c.id}
                  type="button"
                  title={c.name}
                  aria-label={c.name}
                  onClick={() => go(i)}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 font-serif text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#b0546b]"
                  style={{
                    background: circleBg(img, on),
                    color: on ? "#fff" : ACCENT,
                    borderColor: on ? ACCENT : "#fff",
                    boxShadow: on ? "0 8px 22px rgba(176,84,107,.33)" : "0 6px 16px rgba(176,84,107,.13)",
                  }}
                >
                  {(!img || on) && pad(i)}
                </button>
              );
            })}
          </div>
        )}

        <p className="pb-6 text-center text-[13px] text-[#8c7a80]">Click a circle or card, use the arrows, or press ← →</p>
      </div>
      {drawer && <CategoryDrawer cat={CATEGORIES[drawer.index]} open onClose={() => setDrawer(null)} startFormat={drawer.formatId} />}
    </div>
  );
}
