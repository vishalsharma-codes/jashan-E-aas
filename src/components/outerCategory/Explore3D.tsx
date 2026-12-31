// src/components/outerCategory/Explore3D.tsx   (route: /explore-3d)
// Needs:  npm i three   and   npm i -D @types/three
// Flow:   Categories -> Formats -> Variants -> Hall (vendor-service booths)
// Ends at your existing vendors page:  /events/:category/:format/:variant/vendors?s=<service ids>
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, RotateCcw, RotateCw, Search, ZoomIn, ZoomOut, Home } from "lucide-react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { CATEGORIES, getCategory } from "@/lib/eventTaxonomy";
import { landmark } from "./landmarks";

const ACCENT = "#b0546b";
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const EMOJI = ["\u{1F48D}","\u{1F3E2}","\u{1F389}","\u{1F393}","\u{1F3A4}","\u{1FA94}","\u{1F3DB}\uFE0F","\u{1F3C6}","\u{1F6A9}","\u2764\uFE0F","\u{1F457}","\u{1F4BB}","\u{1F3AA}","\u{1F37D}\uFE0F","\u{1F3AC}","\u{1F4A1}","\u{1F9D8}","\u{1F3D8}\uFE0F","\u{1F33E}","\u{1F3CE}\uFE0F"];
const hue = (i: number, n: number, l = 58) => new THREE.Color().setHSL((i / n + 0.93) % 1, 0.55, l / 100);

type Sel = { cat?: string; fmt?: string; variant?: string };
type Item = { key: string; label: string; emoji?: string; color: THREE.Color; kind?: string; building?: THREE.Group };

/* ---------- small three helpers ---------- */
const GOLD = 0xf0b429;
function canvasTex(draw: (g: CanvasRenderingContext2D) => void, repeat = 1) {
  const c = document.createElement("canvas"); c.width = c.height = 128;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  return t;
}
const GRASS = canvasTex((g) => {
  g.fillStyle = "#e6e6e6"; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1200; i++) { g.fillStyle = i % 2 ? "#fff" : "#bbb"; g.fillRect(Math.random() * 128, Math.random() * 128, 2, 4); }
}, 2);
const BRICK = canvasTex((g) => {
  g.fillStyle = "#bbb"; g.fillRect(0, 0, 128, 128); g.fillStyle = "#fff";
  for (let r = 0; r < 8; r++) for (let x = r % 2 ? -16 : 0; x < 128; x += 32) g.fillRect(x + 1, r * 16 + 1, 30, 14);
});
const WATER = canvasTex((g) => {
  g.fillStyle = "#3fb4e0"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "rgba(255,255,255,.35)"; g.lineWidth = 3;
  for (let y = 16; y < 128; y += 32) for (let x = 0; x < 128; x += 64) { g.beginPath(); g.arc(x + 32, y, 14, 0.3, 2.8); g.stroke(); }
}, 14);
const STAR = canvasTex((g) => {
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 60);
  r.addColorStop(0, "#fff"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
});

function decorate(g: THREE.Group, kind: string) {
  if (["castle", "arch", "dome"].includes(kind)) g.traverse((o) => {
    const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined;
    if (m && !m.metalness) m.map = BRICK;
  });
  const win = (x: number, y: number, z: number) => {
    const w = box(0.4, 0.55, 0.08, 0xffe27a, x, y, z);
    (w.material as THREE.MeshStandardMaterial).emissive.set(0xffb300); g.add(w);
  };
  if (kind === "castle") [-1.6, 1.6].forEach((x) => win(x, 1.4, 1.74));
  if (kind === "house") [-1.1, 1.1].forEach((x) => win(x, 1.2, 1.63));
  if (kind === "arch") [-1.6, -0.8, 0.8, 1.6].forEach((x) => win(x, 0.7, 1.73));
  if (kind === "tower") for (let i = 0; i < 5; i++) [-1.2, -0.6, 0].forEach((x) => win(x, 1.5 + i, 1.23));
}
/** Name pill. Wraps long names onto two lines, never cuts text, and (fixed=true) keeps a constant on-screen size. */
function label(text: string, size = 1, pale = false, fixed = false, maxW = 330): THREE.Sprite {
  const FONT = "700 38px Georgia, serif", LINE = 50, PADX = 30, PADY = 18;
  const meas = document.createElement("canvas").getContext("2d")!; meas.font = FONT;
  const words = text.split(" "); const lines: string[] = [];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if (cur !== undefined && meas.measureText(cur + " " + w).width <= maxW) lines[lines.length - 1] = cur + " " + w; else lines.push(w);
  }
  const tw = Math.max(...lines.map((l) => meas.measureText(l).width));
  const W = Math.ceil(tw + PADX * 2), H = lines.length * LINE + PADY * 2;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  g.fillStyle = pale ? "#d6486f" : "#fff8f2";
  g.beginPath(); g.roundRect(3, 3, W - 6, H - 6, Math.min(40, H / 2 - 3)); g.fill();
  g.lineWidth = 5; g.strokeStyle = pale ? "#fff" : "#d6486f"; g.stroke();
  g.font = FONT; g.fillStyle = pale ? "#fff" : "#8a1f45"; g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach((l, i) => g.fillText(l, W / 2, PADY + LINE / 2 + i * LINE + 2));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthTest: false, transparent: true, sizeAttenuation: !fixed }));
  const hh = fixed ? 0.032 * size * (H / 112) : 1.14 * size * (H / 112);
  s.scale.set(hh * (W / H), hh, 1); s.center.set(0.5, 0); s.renderOrder = 10;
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
type Col = THREE.Color | number;
const box = (w: number, h: number, d: number, c: Col, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(c)); m.position.set(x, y, z); return m;
};
const cyl = (rt: number, rb: number, h: number, c: Col, x = 0, y = 0, z = 0, seg = 20) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(c)); m.position.set(x, y, z); return m;
};
const cone = (r: number, h: number, c: Col, x = 0, y = 0, z = 0, seg = 4) => {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat(c)); m.position.set(x, y, z); if (seg === 4) m.rotation.y = Math.PI / 4; return m;
};

/** One recognisable building per kind (about 5 x 5 footprint). */
function model(kind: string, tint: THREE.Color): THREE.Group {
  const g = new THREE.Group();
  const roof = new THREE.Color(0xff5a2a).lerp(tint, 0.25);
  if (kind === "castle") {
    g.add(box(5, 2.4, 3.4, 0xe58a3a, 0, 1.2, 0));
    for (const [x, z] of [[-2.5, -1.7], [2.5, -1.7], [-2.5, 1.7], [2.5, 1.7]]) { g.add(cyl(0.7, 0.7, 3.6, 0xe58a3a, x, 1.8, z)); g.add(cone(0.95, 1.2, 0xb23a2a, x, 4.2, z, 16)); }
    for (let i = 0; i < 6; i++) g.add(box(0.5, 0.5, 0.4, 0xe58a3a, -2 + i * 0.8, 2.65, 1.7));
    g.add(box(1.2, 1.5, 0.2, 0x5a2d1a, 0, 0.75, 1.75));
  } else if (kind === "arch") {
    g.add(box(5, 1.2, 3.4, 0xe6c9a0, 0, 0.6, 0));
    const v = cyl(1.7, 1.7, 5, 0xeed8b4, 0, 1.2, 0); v.rotation.z = Math.PI / 2; v.scale.set(1, 1, 0.75); g.add(v);
    g.add(box(5.1, 0.25, 0.5, 0x8a5a3a, 0, 2.7, 0.2));
  } else if (kind === "tower") {
    g.add(box(2.4, 6, 2.4, 0xf4f4f6, -0.6, 3, 0)); g.add(box(1.8, 3.4, 1.8, roof, 1.4, 1.7, 0.6)); g.add(box(2.5, 0.25, 2.5, 0x9fb1c2, -0.6, 6.1, 0));
    for (let i = 0; i < 5; i++) g.add(box(2.5, 0.12, 2.5, 0xb8c4d0, -0.6, 1 + i * 1.1, 0));
  } else if (kind === "stadium") {
    const t = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.65, 10, 32), mat(0xe6c9a0)); t.rotation.x = Math.PI / 2; t.position.y = 0.7; g.add(t);
    g.add(cyl(2.1, 2.1, 0.3, 0x1f9d55, 0, 0.35, 0, 32));
  } else if (kind === "dome") {
    g.add(box(4.2, 1.4, 4.2, 0xf6e6c8, 0, 0.7, 0));
    for (const [x, z] of [[-1.7, -1.7], [1.7, -1.7], [-1.7, 1.7], [1.7, 1.7]]) g.add(cyl(0.25, 0.25, 2.2, GOLD, x, 2.4, z, 10));
    const d = new THREE.Mesh(new THREE.SphereGeometry(1.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(GOLD, { metalness: 0.4, roughness: 0.4 })); d.position.y = 3.5; g.add(d);
    g.add(cyl(0.05, 0.12, 1, GOLD, 0, 5.6, 0, 8));
  } else if (kind === "tent") {
    g.add(cone(2.8, 3.6, tint, 0, 1.8, 0, 14)); g.add(cone(2.82, 1.2, 0xffffff, 0, 3.4, 0, 14)); g.add(cyl(0.05, 0.05, 1.2, 0x5a2d1a, 0, 4.6, 0, 6));
  } else if (kind === "glass") {
    const gl = new THREE.Mesh(new THREE.BoxGeometry(5, 2.6, 5), mat(0xcfe8ff, { transparent: true, opacity: 0.35, roughness: 0.1 })); gl.position.y = 1.4; g.add(gl);
    g.add(box(5.1, 0.15, 5.1, 0x9fb1c2, 0, 2.75, 0));
    for (const [x, z] of [[-1, -1], [1.2, 0.8], [0, 1.2]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 10), mat(0x4aa65a)); b.position.set(x, 0.9, z); g.add(b); }
  } else { // house
    g.add(box(3.6, 2, 3.2, 0xfff0dc, 0, 1, 0)); g.add(cone(3, 1.7, roof, 0, 2.85, 0)); g.add(box(0.6, 1.1, 0.6, 0x8a5a3a, 1.1, 2.8, -0.6)); g.add(box(0.8, 1.2, 0.1, 0x7a4a2a, 0, 0.6, 1.62));
  }
  decorate(g, kind);
  return g;
}
/** Green plot with tan border; the whole group is the clickable item. */
function plot(it: Item, labelSize = 1.5): THREE.Group {
  const g = new THREE.Group();
  const lawn = box(6.8, 0.3, 6.8, 0x8fd43f, 0, 0.55, 0);
  (lawn.material as THREE.MeshStandardMaterial).map = GRASS;
  g.add(box(7.6, 0.25, 7.6, 0xfff0c9, 0, 0.35, 0), lawn);
  [-2.9, 2.9].forEach((x) => {
    g.add(cyl(0.12, 0.16, 0.8, 0x8a5a3a, x, 1.1, -2.9), cone(0.65, 1.5, 0x2fae4e, x, 2.2, -2.9, 10));
    g.add(cyl(0.06, 0.06, 1.4, 0x7a4a2a, x, 1.4, 2.9), box(0.3, 0.3, 0.3, 0xfff3a0, x, 2.2, 2.9));
  });
  [0xff4f7b, 0xffd23f, 0xffffff, 0xff8a3d, 0xc65bff, 0xff4f7b, 0xffd23f].forEach((c, i) =>
    g.add(box(0.28, 0.28, 0.28, c, -1.8 + i * 0.6, 0.85, 3.05)));
  const m = it.building ?? model(it.kind ?? "house", it.color); m.position.y = 0.7; g.add(m);
  const l = label(it.label, labelSize, false, true); l.position.y = 7; g.add(l);
  return g;
}
function disc(R: number, color: Col): THREE.Group {
  const g = new THREE.Group();
  g.add(cyl(R, R * 1.04, 0.7, color, 0, 0, 0, 64));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R, 0.4, 10, 96), mat(0xffd23f, { emissive: 0xff9f00, emissiveIntensity: 0.6 }));
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.38; g.add(rim);
  return g;
}
function path(a: THREE.Vector3, b: THREE.Vector3, w = 0.8): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(a.distanceTo(b), 0.1, w), mat(0xf5c518));
  m.position.copy(a).add(b).multiplyScalar(0.5); m.position.y = 0.45; m.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x); return m;
}
function booth(it: Item, picked: boolean): THREE.Group {
  const g = new THREE.Group();
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.4, 1.3), mat(it.color));
  b.position.y = 0.7; b.name = "body";
  g.add(b, box(2.3, 0.18, 1.7, 0xffffff, 0, 1.5, 0), box(2.3, 0.1, 0.5, it.color, 0, 1.38, 0.95));
  const l = label(it.label, 0.75, false, false, 250); l.position.y = 1.9; g.add(l);
  const tick = emoji("\u2705", 1.3); tick.name = "tick"; tick.position.set(1, 1.9, 0.6); g.add(tick);
  markPicked(g, picked);
  return g;
}
function markPicked(g: THREE.Object3D, on: boolean) {
  const body = g.getObjectByName("body") as THREE.Mesh | undefined;
  if (body) { const m = body.material as THREE.MeshStandardMaterial; m.emissive.set(on ? 0xb0546b : 0x000000); m.emissiveIntensity = on ? 0.55 : 0; }
  const tick = g.getObjectByName("tick"); if (tick) tick.visible = on;
  g.userData.picked = on; g.scale.setScalar(on ? 1.1 : 1);
}
const keyOf = (o: THREE.Object3D | null): THREE.Object3D | null => { while (o && !o.userData.key) o = o.parent; return o; };
const noRay = (o: THREE.Object3D) => { o.raycast = () => {}; return o; };

/** Four themed islands around a golden hub, like the reference world. */
const ISLANDS = [
  { name: "Celebrations", at: [0, -42], col: 0xffb6c8, ids: ["CAT-01", "CAT-03", "CAT-06", "CAT-13", "CAT-14"] },
  { name: "Entertainment", at: [-48, 4], col: 0xff9ee8, ids: ["CAT-05", "CAT-15", "CAT-11", "CAT-08", "CAT-20"] },
  { name: "Business", at: [48, 0], col: 0xd6c2ee, ids: ["CAT-02", "CAT-04", "CAT-07", "CAT-16", "CAT-09", "CAT-12"] },
  { name: "Community", at: [2, 46], col: 0xc9e8a8, ids: ["CAT-17", "CAT-10", "CAT-18", "CAT-19"] },
];
const KIND: Record<string, string> = {
  "CAT-01": "castle", "CAT-02": "tower", "CAT-03": "house", "CAT-04": "arch", "CAT-05": "stadium", "CAT-06": "dome", "CAT-07": "arch",
  "CAT-08": "stadium", "CAT-09": "dome", "CAT-10": "house", "CAT-11": "glass", "CAT-12": "tower", "CAT-13": "tent", "CAT-14": "dome",
  "CAT-15": "arch", "CAT-16": "tower", "CAT-17": "glass", "CAT-18": "house", "CAT-19": "house", "CAT-20": "arch",
};
const VILLAGE = ["house", "tent", "dome", "arch", "castle"];

function buildWorld(content: THREE.Group) {
  const water = new THREE.Mesh(new THREE.CircleGeometry(98, 80), mat(0xffffff, { map: WATER, roughness: 0.25 }));
  water.rotation.x = -Math.PI / 2; water.position.y = -0.5; content.add(noRay(water));
  for (let k = 0; k < 2; k++) {
    const pos = new Float32Array(350 * 3);
    for (let i = 0; i < 350; i++) { const r = 96 * Math.sqrt(Math.random()), a = Math.random() * 6.283; pos.set([Math.cos(a) * r, -0.3, Math.sin(a) * r], i * 3); }
    const sp = new THREE.BufferGeometry(); sp.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(sp, new THREE.PointsMaterial({ map: STAR, size: 1.6, transparent: true, depthWrite: false }));
    stars.name = `sparkle${k}`; content.add(noRay(stars));
  }

  const hub = new THREE.Group(); hub.add(disc(5.2, 0xfbe7b5));
  const tm = model("dome", new THREE.Color(GOLD)); tm.scale.setScalar(0.8); tm.position.y = 0.4; hub.add(tm);
  const hl = label("JASHAN-E-AAS", 1.5, true, true); hl.position.y = 6; hub.add(hl); content.add(hub);

  ISLANDS.forEach((isl) => {
    const c = new THREE.Vector3(isl.at[0], 0, isl.at[1]);
    const d = disc(21, isl.col); d.position.copy(c); content.add(d);
    content.add(path(new THREE.Vector3(0, 0, 0), c, 1));
    const gl = label(isl.name, 1.7, true, true); gl.position.set(c.x, 1.2, c.z); content.add(gl);
    isl.ids.forEach((id, k) => {
      const cat = getCategory(id); if (!cat) return;
      const a = (k / isl.ids.length) * Math.PI * 2 - Math.PI / 2, R = isl.ids.length > 5 ? 14.5 : 13;
      const p = new THREE.Vector3(c.x + Math.cos(a) * R, 0, c.z + Math.sin(a) * R);
      const idx = CATEGORIES.findIndex((x) => x.id === id);
      const g = plot({ key: id, label: cat.shortName, color: hue(idx, CATEGORIES.length, 60), kind: KIND[id] }, 0.9);
      g.position.copy(p); g.userData.key = id; content.add(g);
      content.add(path(c, p, 0.7));
    });
  });
}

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
  const three = useRef<{
    content: THREE.Group; goTo: (p: THREE.Vector3, t: THREE.Vector3) => void;
    zoom: (f: number) => void; orbit: (a: number) => void; reset: () => void; spin: (on: boolean) => void;
  } | null>(null);
  const [spinning, setSpinning] = useState(false);

  /* scene setup (once) */
  useEffect(() => {
    const el = host.current!;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true }); } catch { setNoGL(true); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0xbfeaff); scene.fog = new THREE.Fog(0xbfeaff, 150, 320);
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 600); camera.position.set(0, 60, 86);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xffc9a8, 1.5));
    const sun = new THREE.DirectionalLight(0xffe2b0, 1.8); sun.position.set(40, 80, 30); scene.add(sun);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -110, right: 110, top: 110, bottom: -110, far: 300 }); sun.shadow.camera.updateProjectionMatrix(); sun.shadow.bias = -0.0005;
    const ground = new THREE.Mesh(new THREE.CircleGeometry(400, 64), mat(0x5cc3e6)); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.9; scene.add(ground);
    const content = new THREE.Group(); scene.add(content);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.maxPolarAngle = Math.PI / 2.1; controls.minDistance = 6; controls.maxDistance = 140;

    // camera fly-in: the moment the user touches the scene, the fly-in stops so they are never fought
    let goal: { p: THREE.Vector3; t: THREE.Vector3; n: number } | null = null;
    let home: { p: THREE.Vector3; t: THREE.Vector3 } | null = null;
    controls.addEventListener("start", () => { goal = null; });
    controls.zoomSpeed = 1.2; controls.rotateSpeed = 0.9; controls.panSpeed = 0.9; controls.screenSpacePanning = true;
    const place = (o: THREE.Vector3) => {
      o.setLength(THREE.MathUtils.clamp(o.length(), controls.minDistance, controls.maxDistance));
      camera.position.copy(controls.target).add(o);
    };
    three.current = {
      content,
      goTo: (p, t) => { home = { p: p.clone(), t: t.clone() }; goal = { p, t, n: 0 }; },
      zoom: (f) => { goal = null; place(camera.position.clone().sub(controls.target).multiplyScalar(f)); },
      orbit: (a) => { goal = null; place(camera.position.clone().sub(controls.target).applyAxisAngle(new THREE.Vector3(0, 1, 0), a)); },
      reset: () => { if (home) goal = { p: home.p.clone(), t: home.t.clone(), n: 0 }; },
      spin: (on) => { controls.autoRotate = on; controls.autoRotateSpeed = 1.2; },
    };

    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
    resize(); const ro = new ResizeObserver(resize); ro.observe(el);

    const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
    const hit = (e: PointerEvent) => {
      const r = renderer.domElement.getBoundingClientRect();
      mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(mouse, camera);
      for (const h of ray.intersectObjects(content.children, true)) { const k = keyOf(h.object); if (k) return k; }
      return null;
    };
    let down = { x: 0, y: 0 }, hover: THREE.Object3D | null = null;
    const onDown = (e: PointerEvent) => { down = { x: e.clientX, y: e.clientY }; };
    const onMove = (e: PointerEvent) => {
      if (e.buttons) return; // dragging / panning: leave the camera alone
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
        camera.position.lerp(goal.p, 0.08); controls.target.lerp(goal.t, 0.08);
        if (++goal.n > 90 || camera.position.distanceTo(goal.p) < 0.3) goal = null;
      }
      content.traverse((o) => { if (o.userData.float) o.position.y = 5 + Math.sin(t * 2 + o.id) * 0.25; });
      WATER.offset.set(t * 0.015, t * 0.01);
      [0, 1].forEach((k) => {
        const s = content.getObjectByName(`sparkle${k}`) as THREE.Points | undefined;
        if (s) (s.material as THREE.PointsMaterial).opacity = 0.55 + 0.45 * Math.sin(t * 2.5 + k * Math.PI);
      });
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
    const village = (items: Item[], title: string, ico?: string) => {
      const n = items.length, R = 10 + n * 1.1;
      const base = disc(R + 8, 0xfbe3d3); content.add(base);
      const plaza = disc(4, 0xfff2dc); plaza.position.y = 0.1; content.add(plaza);
      if (ico) { const e = emoji(ico, 4); e.position.y = 4.2; e.userData.float = true; content.add(e); }
      const tl = label(title, 1.5, true, true); tl.position.y = 1.0; content.add(tl);
      items.forEach((it, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2, p = new THREE.Vector3(Math.cos(a) * R, 0, Math.sin(a) * R);
        const g = plot({ ...it, kind: VILLAGE[i % VILLAGE.length] }, 1.2); g.position.copy(p); g.userData.key = it.key; content.add(g);
        content.add(path(new THREE.Vector3(0, 0, 0), p, 0.7));
      });
      t.goTo(new THREE.Vector3(0, R * 0.9 + 8, R * 1.45 + 10), new THREE.Vector3(0, 1, 0));
    };
    const content = t.content;
    if (level === "categories") {
      buildWorld(content);
      t.goTo(new THREE.Vector3(0, 50, 72), new THREE.Vector3(0, 0, 2));
    } else if (level === "formats" && cat) {
      const idx = CATEGORIES.findIndex((c) => c.id === cat.id);
      village(cat.formats.map((f, i) => {
        const color = hue(i, cat.formats.length, 62);
        return { key: f.id, label: f.name, color, building: landmark(cat.name, f.name) };
      }), cat.shortName, EMOJI[idx]);
    } else if (level === "variants" && fmt) {
      village(fmt.variants.map((v, i) => ({ key: v, label: v, color: hue(i, fmt.variants.length, 62) })), fmt.name);
    } else if (level === "hall" && cat) {
      // light, open hall: low wall, no columns, two staggered rings of booths so every name stays readable
      const n = cat.services.length, R = Math.max(9, n * 0.4), two = n > 14, Rmax = two ? R + 2.8 : R, Rw = Rmax + 3.5;
      content.add(cyl(Rw, Rw + 0.4, 0.6, 0xf6ebe0, 0, -0.3, 0, 64), cyl(Rw - 1.2, Rw - 1.2, 0.05, 0xead5c2, 0, 0.02, 0, 64));
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(Rw, Rw, 4, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x9a4aa8, side: THREE.BackSide, roughness: 0.85 }));
      wall.position.y = 2; content.add(noRay(wall));
      const rim = new THREE.Mesh(new THREE.TorusGeometry(Rw, 0.22, 8, 96), mat(GOLD)); rim.rotation.x = Math.PI / 2; rim.position.y = 4; content.add(noRay(rim));
      content.add(cyl(3.2, 3.2, 0.35, 0xd9a441, 0, 0.1, 0, 40));
      const hl = label(`${fmt?.name ?? ""}${sel.variant ? " - " + sel.variant : ""}`, 1.3, true, true); hl.position.y = 0.6; content.add(hl);
      cat.services.forEach((s2, i) => {
        const it: Item = { key: s2.id, label: s2.name.replace(/\s*\(.*\)/, ""), color: hue(i, n, 55) };
        const g = booth(it, api.current.picked.includes(it.key)), a = (i / n) * Math.PI * 2 - Math.PI / 2, r = two && i % 2 ? Rmax : R;
        g.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); g.rotation.y = -a - Math.PI / 2; g.userData.key = it.key; content.add(g);
      });
      t.goTo(new THREE.Vector3(0, Rmax * 1.1 + 12, Rmax * 1.0 + 12), new THREE.Vector3(0, 0.5, 0));
    }
    t.content.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.castShadow = level !== "hall"; m.receiveShadow = true; } });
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

  const title = { categories: "Pick an event category", formats: cat?.name, variants: fmt?.name, hall: "Pick the services you need" }[level];
  const crumbs = [cat?.shortName, fmt?.name, sel.variant].filter(Boolean).join(" > ");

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
      <div className="absolute bottom-16 left-4 flex flex-col gap-2">
        {([
          [ZoomIn, "Zoom in", () => three.current?.zoom(0.8)],
          [ZoomOut, "Zoom out", () => three.current?.zoom(1.25)],
          [RotateCcw, "Rotate left", () => three.current?.orbit(0.35)],
          [RotateCw, "Rotate right", () => three.current?.orbit(-0.35)],
          [Home, "Reset view", () => three.current?.reset()],
        ] as const).map(([Icon, name, fn]) => (
          <button key={name} onClick={fn} aria-label={name} title={name}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#b0546b]/30 bg-white/90 text-[#4a3a40] shadow hover:bg-white">
            <Icon size={18} />
          </button>
        ))}
        <button onClick={() => { three.current?.spin(!spinning); setSpinning(!spinning); }} aria-pressed={spinning} title="Auto-rotate"
          className={`h-10 rounded-full border border-[#b0546b]/30 px-3 text-xs font-semibold shadow ${spinning ? "bg-[#b0546b] text-white" : "bg-white/90 text-[#4a3a40]"}`}>
          Spin
        </button>
      </div>
      <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/80 px-4 py-1.5 text-xs text-[#8c7a80]">
        Drag to rotate | right-drag to move | scroll to zoom | click to choose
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
