// src/components/outerCategory/Explore3D.tsx   (route: /explore-3d)
// Needs:  npm i three   and   npm i -D @types/three
// Flow:   Categories -> Formats -> Variants -> Hall (vendor-service booths)
// Ends at your existing vendors page:  /events/:category/:format/:variant/vendors?s=<service ids>
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CATEGORIES, getCategory } from "@/lib/eventTaxonomy";

const ACCENT = "#b0546b";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const EMOJI = ["💍","🏢","🎉","🎓","🎤","🪔","🏛️","🏆","🚩","❤️","👗","💻","🎪","🍽️","🎬","💡","🧘","🏘️","🌾","🏎️"];
const hue = (i: number, n: number, l = 58) => new THREE.Color().setHSL((i / n + 0.93) % 1, 0.55, l / 100);

type Sel = { cat?: string; fmt?: string; variant?: string };
type Item = { key: string; label: string; emoji?: string; color: THREE.Color };

/* ---------- small three helpers ---------- */
function label(text: string, size = 1): THREE.Sprite {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 112;
  const g = c.getContext("2d")!;
  g.font = "600 40px Georgia, serif";
  const t = text.length > 26 ? text.slice(0, 25) + "…" : text;
  const w = Math.min(500, g.measureText(t).width + 40);
  g.fillStyle = "rgba(74,58,64,.88)";
  g.beginPath(); g.roundRect((512 - w) / 2, 14, w, 84, 24); g.fill();
  g.fillStyle = "#fff"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(t, 256, 57);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true }));
  s.scale.set(5.2 * size, 1.14 * size, 1); s.renderOrder = 10;
  return s;
}
function emoji(ch: string, size = 3): THREE.Sprite {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d")!; g.font = "92px serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(ch, 64, 70);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthTest: false }));
  s.scale.set(size, size, 1); s.renderOrder = 11; return s;
}
const mat = (c: THREE.Color | number, extra: Partial<THREE.MeshStandardMaterialParameters> = {}) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...extra });

function island(it: Item): THREE.Group {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(3.4, 3.8, 0.8, 32), mat(0xf3d7cf)); base.position.y = -0.2;
  const top = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.2, 0.3, 32), mat(it.color)); top.position.y = 0.3;
  g.add(base, top);
  [[-1.2, .4], [1.2, -.5], [0.2, 1.3]].forEach(([x, z], k) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.2 + k * 0.5, 1.3), mat(0xfff6f0)); b.position.set(x, 1.1 + k * 0.25, z);
    const r = new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.9, 4), mat(it.color.clone().multiplyScalar(0.7))); r.position.set(x, 2.1 + k * 0.5, z); r.rotation.y = Math.PI / 4;
    g.add(b, r);
  });
  if (it.emoji) { const e = emoji(it.emoji); e.position.y = 5; e.userData.float = true; g.add(e); }
  const l = label(it.label); l.position.y = 3.9; g.add(l);
  return g;
}
function pavilion(it: Item): THREE.Group {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.5, 24), mat(0xf3d7cf));
  const b = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2, 2.6), mat(it.color));
  b.position.y = 1.2;
  const r = new THREE.Mesh(new THREE.ConeGeometry(2.3, 1.4, 4), mat(it.color.clone().multiplyScalar(0.7))); r.position.y = 2.9; r.rotation.y = Math.PI / 4;
  g.add(p, b, r);
  const l = label(it.label, 1.05); l.position.y = 4.6; g.add(l);
  return g;
}
function booth(it: Item, picked: boolean): THREE.Group {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.5, 1.2), mat(it.color));
  b.position.y = 0.75; b.name = "body";
  const t = new THREE.Mesh(new THREE.BoxGeometry(2, 0.2, 1.5), mat(0xffffff)); t.position.y = 1.6;
  g.add(b, t);
  const l = label(it.label, 0.62); l.position.y = 2.5; g.add(l);
  markPicked(g, picked);
  return g;
}
function markPicked(g: THREE.Object3D, on: boolean) {
  const body = g.getObjectByName("body") as THREE.Mesh | undefined;
  if (body) { const m = body.material as THREE.MeshStandardMaterial; m.emissive.set(on ? 0xb0546b : 0x000000); m.emissiveIntensity = on ? 0.7 : 0; }
  g.userData.picked = on; g.scale.setScalar(on ? 1.12 : 1);
}
const keyOf = (o: THREE.Object3D | null): THREE.Object3D | null => { while (o && !o.userData.key) o = o.parent; return o; };

/* ---------- component ---------- */
export default function Explore3D() {
  const nav = useNavigate();
  const host = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<Sel>({});
  const [picked, setPicked] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [noGL, setNoGL] = useState(false);

  const cat = sel.cat ? getCategory(sel.cat) : undefined;
  const fmt = cat?.formats.find((f) => f.id === sel.fmt);
  const level = !cat ? "categories" : !fmt ? "formats" : fmt.variants.length && !sel.variant ? "variants" : "hall";

  // refs so the (once-created) three.js handlers always see fresh state
  const api = useRef({ level, sel, cat, fmt, picked, setSel, setPicked });
  api.current = { level, sel, cat, fmt, picked, setSel, setPicked };
  const three = useRef<{ content: THREE.Group; goTo: (p: THREE.Vector3, t: THREE.Vector3) => void } | null>(null);

  /* scene setup (once) */
  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch { setNoGL(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0xfdf1ec); scene.fog = new THREE.Fog(0xfdf1ec, 60, 130);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300); camera.position.set(0, 34, 46);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xf2d3cc, 1.1));
    const sun = new THREE.DirectionalLight(0xfff0e6, 1.4); sun.position.set(20, 40, 15); scene.add(sun);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(90, 64), mat(0xf7e3dc)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.7; scene.add(ground);
    const content = new THREE.Group(); scene.add(content);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.maxPolarAngle = Math.PI / 2.1; controls.minDistance = 6; controls.maxDistance = 80;

    let goal: { p: THREE.Vector3; t: THREE.Vector3 } | null = null;
    three.current = { content, goTo: (p, t) => { goal = { p, t }; } };

    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); const ro = new ResizeObserver(resize); ro.observe(el);

    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
    const hit = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, camera);
      const h = ray.intersectObjects(content.children, true).find((x) => !(x.object as THREE.Sprite).isSprite) ?? ray.intersectObjects(content.children, true)[0];
      return h ? keyOf(h.object) : null;
    };
    let down = { x: 0, y: 0 }, hover: THREE.Object3D | null = null;
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; };
    const onMove = (e: PointerEvent) => {
      const o = hit(e); renderer.domElement.style.cursor = o ? "pointer" : "grab";
      if (hover && hover !== o) hover.scale.setScalar(hover.userData.picked ? 1.12 : 1);
      if (o) o.scale.setScalar(1.1); hover = o;
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) > 5) return; // it was a drag
      const o = hit(e); if (!o) return;
      const k = o.userData.key as string, a = api.current;
      if (a.level === "categories") a.setSel({ cat: k });
      else if (a.level === "formats") a.setSel({ cat: a.sel.cat, fmt: k });
      else if (a.level === "variants") a.setSel({ ...a.sel, variant: k });
      else a.setPicked(a.picked.includes(k) ? a.picked.filter((x) => x !== k) : [...a.picked, k]);
    };
    const d = renderer.domElement;
    d.addEventListener("pointerdown", onDown); d.addEventListener("pointermove", onMove); d.addEventListener("pointerup", onUp);

    let raf = 0; const clock = new THREE.Clock();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      const t = clock.getElapsedTime();
      if (goal) {
        camera.position.lerp(goal.p, 0.06); controls.target.lerp(goal.t, 0.06);
        if (camera.position.distanceTo(goal.p) < 0.1) goal = null;
      }
      content.traverse((o) => { if (o.userData.float) o.position.y = 5 + Math.sin(t * 2 + o.id) * 0.25; });
      controls.update(); renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      d.removeEventListener("pointerdown", onDown); d.removeEventListener("pointermove", onMove); d.removeEventListener("pointerup", onUp);
      controls.dispose(); renderer.dispose(); el.removeChild(renderer.domElement);
    };
  }, []);

  /* rebuild the scene when the level / selection changes */
  useEffect(() => {
    const t = three.current; if (!t) return;
    t.content.clear();
    const ring = (items: Item[], R: number, make: (i: Item) => THREE.Group) =>
      items.forEach((it, i) => {
        const g = make(it); const a = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        g.position.set(Math.cos(a) * R, 0, Math.sin(a) * R); g.userData.key = it.key; t.content.add(g);
      });
    if (level === "categories") {
      ring(CATEGORIES.map((c, i) => ({ key: c.id, label: c.shortName, emoji: EMOJI[i], color: hue(i, CATEGORIES.length) })), 27, island);
      t.goTo(new THREE.Vector3(0, 34, 46), new THREE.Vector3(0, 0, 0));
    } else if (level === "formats" && cat) {
      ring(cat.formats.map((f, i) => ({ key: f.id, label: f.name, color: hue(i, cat.formats.length, 62) })), 10 + cat.formats.length, pavilion);
      t.goTo(new THREE.Vector3(0, 15, 24), new THREE.Vector3(0, 1, 0));
    } else if (level === "variants" && fmt) {
      ring(fmt.variants.map((v, i) => ({ key: v, label: v, color: hue(i, fmt.variants.length, 62) })), 10 + fmt.variants.length, pavilion);
      t.goTo(new THREE.Vector3(0, 15, 24), new THREE.Vector3(0, 1, 0));
    } else if (level === "hall" && cat) {
      const n = cat.services.length, R = Math.max(9, n * 0.5);
      const floor = new THREE.Mesh(new THREE.CylinderGeometry(R + 3, R + 3.4, 0.6, 48), mat(0x3a2530)); floor.position.y = -0.3; t.content.add(floor);
      const stage = new THREE.Mesh(new THREE.CylinderGeometry(3, 3, 0.4, 32), mat(0xd9a441, { metalness: 0.4 })); stage.position.y = 0.1; t.content.add(stage);
      const ch = label(`${fmt?.name ?? ""}${sel.variant ? " · " + sel.variant : ""}`, 1.4); ch.position.y = 4; t.content.add(ch);
      ring(cat.services.map((s, i) => ({ key: s.id, label: s.name.replace(/\s*\(.*\)/, ""), color: hue(i, n, 55) })), R, (it) => booth(it, api.current.picked.includes(it.key)));
      t.goTo(new THREE.Vector3(0, R * 0.8 + 4, R * 1.5 + 4), new THREE.Vector3(0, 1, 0));
    }
  }, [level, cat, fmt, sel.variant]); // eslint-disable-line react-hooks/exhaustive-deps

  /* highlight picked booths without rebuilding */
  useEffect(() => { three.current?.content.children.forEach((g) => g.userData.key && markPicked(g, picked.includes(g.userData.key))); }, [picked]);

  const back = useCallback(() => {
    if (level === "hall") setSel(fmt?.variants.length ? { cat: sel.cat, fmt: sel.fmt } : { cat: sel.cat });
    else if (level === "variants") setSel({ cat: sel.cat });
    else if (level === "formats") setSel({});
    else nav("/categories");
    setPicked([]); setQ("");
  }, [level, fmt, sel, nav]);

  const services = useMemo(() => (cat?.services ?? []).filter((s) => s.name.toLowerCase().includes(q.toLowerCase())), [cat, q]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const findVendors = () =>
    nav(`/events/${cat!.slug}/${fmt!.id}/${sel.variant ? slug(sel.variant) : "all"}/vendors?s=${picked.join(",")}`);

  const title = { categories: "Pick an island", formats: cat?.name, variants: fmt?.name, hall: "Pick the services you need" }[level];
  const crumbs = [cat?.shortName, fmt?.name, sel.variant].filter(Boolean).join("  ›  ");

  if (noGL) return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#fdf1ec] p-6 text-center text-[#4a3a40]">
      <p>Your device can't run the 3D view. The regular explorer works everywhere.</p>
      <button className="rounded-full px-6 py-2 text-white" style={{ background: ACCENT }} onClick={() => nav("/categories")}>Open categories</button>
    </div>
  );

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#fdf1ec] text-[#4a3a40]">
      <div ref={host} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-4">
        <button onClick={back} className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#b0546b]/30 bg-white/90 px-4 py-2 text-sm font-medium">
          <ArrowLeft size={16} /> {level === "categories" ? "Flat view" : "Back"}
        </button>
        <div className="rounded-2xl bg-white/85 px-5 py-2 text-center shadow">
          <h1 className="font-serif text-xl font-bold">{title}</h1>
          {crumbs && <p className="text-xs text-[#8c7a80]">{crumbs}</p>}
        </div>
        <span className="w-24" />
      </div>
      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/80 px-4 py-1.5 text-xs text-[#8c7a80]">
        Drag to look around, scroll to zoom, click to choose
      </p>

      {level === "hall" && cat && (
        <aside className="absolute bottom-0 right-0 top-16 flex w-[min(380px,100%)] flex-col rounded-tl-3xl border-l border-[#b0546b]/25 bg-white/95 shadow-xl backdrop-blur">
          <div className="p-4 pb-2">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-2.5 text-[#8c7a80]" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search services"
                className="w-full rounded-xl border border-[#b0546b]/30 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#b0546b]" />
            </div>
            <p className="mt-2 text-xs text-[#8c7a80]">Click a booth or tick a service below.</p>
          </div>
          <div className="flex-1 space-y-1.5 overflow-y-auto px-4 pb-4">
            {services.map((s) => {
              const on = picked.includes(s.id);
              return (
                <button key={s.id} onClick={() => toggle(s.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm ${on ? "border-[#b0546b] bg-[#b0546b]/10" : "border-[#b0546b]/20 bg-white"}`}>
                  <span>{s.name}{s.detail && <span className="block text-xs text-[#8c7a80]">{s.detail}</span>}</span>
                  <span className={`h-4 w-4 shrink-0 rounded-full border ${on ? "border-[#b0546b] bg-[#b0546b]" : "border-[#8c7a80]/50"}`} />
                </button>
              );
            })}
          </div>
          <div className="border-t border-[#b0546b]/20 p-4">
            <button disabled={!picked.length} onClick={findVendors}
              className="h-11 w-full rounded-xl text-sm font-semibold text-white disabled:opacity-40" style={{ background: ACCENT }}>
              Find vendors ({picked.length})
            </button>
          </div>
        </aside>
      )}
    </div>
  );
}