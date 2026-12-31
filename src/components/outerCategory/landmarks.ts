// src/components/outerCategory/landmarks.ts
// Name-specific buildings for the existing island layout.
import * as THREE from "three";
import { CATEGORIES } from "@/lib/eventTaxonomy";

type G = THREE.Group;

/* ---------- shapes ---------- */
const mat = (c: THREE.ColorRepresentation, glow = false) =>
  new THREE.MeshStandardMaterial({ color: c, roughness: 0.7, emissive: glow ? c : 0x000000, emissiveIntensity: glow ? 0.6 : 0 });
function add(g: G, geo: THREE.BufferGeometry, c: number, x: number, y: number, z: number, glow = false) {
  const m = new THREE.Mesh(geo, mat(c, glow)); m.position.set(x, y, z); g.add(m); return m;
}
const B = (g: G, w: number, h: number, d: number, c: number, x = 0, y = 0, z = 0, glow = false) =>
  add(g, new THREE.BoxGeometry(w, h, d), c, x, y, z, glow);
const C = (g: G, rt: number, rb: number, h: number, c: number, x = 0, y = 0, z = 0, seg = 16) =>
  add(g, new THREE.CylinderGeometry(rt, rb, h, seg), c, x, y, z);
const S = (g: G, r: number, c: number, x = 0, y = 0, z = 0, glow = false) =>
  add(g, new THREE.SphereGeometry(r, 14, 10), c, x, y, z, glow);
const T = (g: G, r: number, tube: number, c: number, x = 0, y = 0, z = 0) =>
  add(g, new THREE.TorusGeometry(r, tube, 8, 32), c, x, y, z);

/* ---------- landmarks (first match wins) ---------- */
const LANDMARKS: [RegExp, (g: G) => void][] = [
  [/arts|craft|film/i, (g) => { // giant film reel and easel
    T(g, 1.7, 0.35, 0x30343f, -0.8, 2.3, 0);
    for (let i = 0; i < 5; i++) { const a = i * 1.256; S(g, 0.42, 0xf2c14e, -0.8 + Math.cos(a), 2.3 + Math.sin(a), 0); }
    B(g, 1.8, 1.5, 0.15, 0xffffff, 1.8, 2, 1); B(g, 1.4, 1.1, 0.05, 0xe4576b, 1.8, 2, 1.1);
    [-0.6, 0.6].forEach((x) => B(g, 0.12, 2.2, 0.12, 0x8a5a3a, 1.8 + x, 1.1, 0.9));
  }],
  [/beach|desert|tourism/i, (g) => { // dune, palm, parasol
    const dune = S(g, 2.4, 0xe3b872, 0, 0, 0); dune.scale.y = 0.3;
    C(g, 0.18, 0.28, 3.8, 0x8a5a3a, -1.3, 2.2, 0, 8);
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; const l = B(g, 1.9, 0.12, 0.5, 0x3fae63, -1.3 + Math.cos(a) * 0.85, 4, -Math.sin(a) * 0.85); l.rotation.y = a; }
    C(g, 0.07, 0.07, 2, 0xffffff, 1.3, 1.5, 0.7); C(g, 0, 1.4, 0.7, 0xf06a5a, 1.3, 2.8, 0.7, 10);
  }],
  [/religious/i, (g) => { // shikhara-style pavilion with diyas
    B(g, 4.4, 0.5, 3.6, 0xf3dfb8, 0, 0.25);
    [-1.6, 1.6].forEach((x) => [-1.2, 1.2].forEach((z) => C(g, 0.18, 0.18, 2.2, 0xd8574a, x, 1.6, z)));
    B(g, 4, 0.35, 3.2, 0xf3dfb8, 0, 2.85);
    [1.4, 1.05, 0.7].forEach((r, i) => C(g, r * 0.7, r, 0.75, 0xf29f3a, 0, 3.4 + i * 0.75, 0, 8));
    S(g, 0.32, 0xffd34e, 0, 5.6, 0, true);
    for (let i = 0; i < 7; i++) S(g, 0.18, 0xffb02e, -1.8 + i * 0.6, 0.65, 1.95, true);
  }],
  [/harvest/i, (g) => { // wheat sheaves and pot
    [-1.7, 0, 1.7].forEach((x, i) => {
      const z = i === 1 ? -0.9 : 0.3;
      C(g, 0.8, 0.35, 2.4, 0xe2b23f, x, 1.2, z, 9); T(g, 0.55, 0.14, 0xa0522d, x, 1.1, z).rotation.x = Math.PI / 2;
      for (let k = 0; k < 5; k++) S(g, 0.25, 0xf5d466, x + Math.cos(k * 1.256) * 0.55, 2.55, z + Math.sin(k * 1.256) * 0.55);
    });
    S(g, 0.75, 0xc0603a, 0, 0.75, 1.5); C(g, 0.4, 0.3, 0.4, 0xc0603a, 0, 1.55, 1.5);
  }],
  [/new year/i, (g) => { // clock tower with fireworks
    B(g, 1.8, 4.4, 1.8, 0x7d8ab8, 0, 2.2); C(g, 0, 1.6, 1.4, 0x3d466e, 0, 5.1, 0, 4).rotation.y = Math.PI / 4;
    C(g, 0.72, 0.72, 0.12, 0xfff0b8, 0, 3.3, 0.96, 32).rotation.x = Math.PI / 2;
    B(g, 0.08, 0.55, 0.08, 0x222222, 0, 3.55, 1.06); B(g, 0.4, 0.08, 0.08, 0x222222, 0.18, 3.3, 1.06);
    [[-2.3, 4.6, 0xff6b8a], [2.3, 5.3, 0xffd34e], [2.1, 3.1, 0x6fd0ff]].forEach(([x, y, c]) => {
      for (let i = 0; i < 8; i++) S(g, 0.14, c, x + Math.cos(i * 0.785) * 0.75, y + Math.sin(i * 0.785) * 0.75, 0, true);
    });
  }],
  [/food|music/i, (g) => { // guitar and food cart
    const body = S(g, 1.2, 0xc4713b, -1.2, 1.3, 0); body.scale.z = 0.35;
    const top = S(g, 0.85, 0xc4713b, -1.2, 2.55, 0); top.scale.z = 0.4;
    S(g, 0.32, 0x3a241a, -1.2, 1.7, 0.4); B(g, 0.35, 2.4, 0.25, 0x5a3520, -1.2, 4.2, 0); B(g, 0.65, 0.65, 0.3, 0x3a241a, -1.2, 5.6, 0);
    B(g, 2.2, 1.2, 1.4, 0x3fa7a0, 1.4, 1.1, 0.4); B(g, 2.6, 0.25, 1.8, 0xf06a5a, 1.4, 3, 0.4);
    [0.4, 2.4].forEach((x) => { C(g, 0.07, 0.07, 1.3, 0xffffff, x, 2.3, 1.05); T(g, 0.38, 0.12, 0x222222, x, 0.45, 1.15); });
  }],
  [/mela|carnival/i, (g) => { // large ferris wheel
    T(g, 2.4, 0.14, 0xff7aa8, 0, 3.4, 0); T(g, 0.35, 0.2, 0xffd34e, 0, 3.4, 0);
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      B(g, 4.8, 0.08, 0.08, 0xffffff, 0, 3.4, 0).rotation.z = a;
      B(g, 0.65, 0.55, 0.7, [0xffd34e, 0x6fd0ff, 0x8ee07a, 0xff7a5a][i % 4], Math.cos(a) * 2.4, 3.4 + Math.sin(a) * 2.4, 0.3);
    }
    [-1, 1].forEach((s) => { B(g, 0.22, 3.8, 0.22, 0xc8c8e0, s * 0.8, 1.7, -0.4).rotation.z = s * 0.45; });
  }],
  [/medical conf|cme/i, (g) => { // lecture hall with screen
    B(g, 4.8, 0.4, 3.2, 0x8a6a55, 0, 0.2); B(g, 4.2, 2.6, 0.25, 0xeef6ff, 0, 2.3, -1.2);
    B(g, 0.4, 1.5, 0.1, 0xe34c55, 0, 2.4, -1.02); B(g, 1.5, 0.4, 0.1, 0xe34c55, 0, 2.4, -1.02);
    B(g, 0.8, 1.2, 0.6, 0x2f6f8f, 1.6, 1, 0.2);
    for (let i = 0; i < 4; i++) B(g, 0.65, 0.65, 0.6, 0x4a90c2, -1.8 + i, 0.72, 1.2);
  }],
  [/blood|donation/i, (g) => { // giant blood drop
    S(g, 1.6, 0xd83d4b, 0, 1.8, 0); C(g, 0, 1.38, 2.2, 0xd83d4b, 0, 3.7, 0, 24);
    B(g, 0.4, 1.3, 0.2, 0xffffff, 0, 1.8, 1.6); B(g, 1.3, 0.4, 0.2, 0xffffff, 0, 1.8, 1.6);
  }],
  [/camp|check/i, (g) => { // medical tent and ambulance
    C(g, 0, 2.3, 2.8, 0xf4fbfc, -0.9, 1.4, -0.3, 4).rotation.y = Math.PI / 4;
    B(g, 2.4, 1.3, 1.3, 0xffffff, 1.3, 1.05, 1.3); B(g, 0.8, 0.5, 1.32, 0x6fb6d6, 2.1, 1.3, 1.3);
    B(g, 0.2, 0.7, 0.05, 0xe34c55, 0.8, 1.1, 1.98); B(g, 0.7, 0.2, 0.05, 0xe34c55, 0.8, 1.1, 1.98);
    B(g, 0.5, 0.2, 0.5, 0xff3b3b, 1.3, 1.85, 1.3, true); [0.6, 2].forEach((x) => T(g, 0.28, 0.14, 0x222222, x, 0.42, 2));
  }],
  [/yoga/i, (g) => { // mats and a seated figure
    [0x71b7a8, 0xe49a6b, 0x9d7ac0].forEach((c, i) => B(g, 1.2, 0.12, 3, c, -1.6 + i * 1.6, 0.1));
    C(g, 0.4, 0.65, 1.5, 0xf08a4b, 0, 1.45, 0); S(g, 0.5, 0xd9a177, 0, 2.65, 0);
    const legs = S(g, 1, 0x4a5fa8, 0, 0.55, 0.2); legs.scale.set(1.4, 0.4, 0.8);
    T(g, 2, 0.1, 0xffd34e, 0, 2.2, -0.9);
  }],
  [/meditation|mindful/i, (g) => { // lotus in a pond
    C(g, 2.6, 2.6, 0.25, 0x3f9fc0, 0, 0.12, 0, 32);
    [[8, 1.6, 0xff7fa8, 0.7], [6, 0.9, 0xffb3cb, 1.3]].forEach(([n, r, c, y]) => {
      for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n; const p = S(g, 0.8, c, Math.cos(a) * r, y, Math.sin(a) * r); p.scale.set(1, 0.35, 0.55); p.rotation.y = -a; p.rotation.z = 0.4; }
    });
    S(g, 0.55, 0xffe27a, 0, 1.6, 0, true);
  }],
  [/fitness|marathon|zumba/i, (g) => { // finish arch and dumbbell
    [-2.2, 2.2].forEach((x) => B(g, 0.4, 3.6, 0.4, 0xf06a5a, x, 1.8, -0.6));
    for (let i = 0; i < 12; i++) [0, 1].forEach((r) => B(g, 0.4, 0.4, 0.45, (i + r) % 2 ? 0x222222 : 0xffffff, -2.2 + i * 0.4, 3.5 + r * 0.4, -0.6));
    C(g, 0.18, 0.18, 2.6, 0xc8c8d0, 0, 0.9, 1).rotation.z = Math.PI / 2;
    [-1.3, 1.3].forEach((x) => { C(g, 0.8, 0.8, 0.5, 0x3d466e, x, 0.9, 1).rotation.z = Math.PI / 2; });
  }],
  [/mental/i, (g) => { // heart sculpture
    [-0.85, 0.85].forEach((x) => S(g, 1.15, 0xf0648c, x, 3.2, 0));
    C(g, 1.6, 0, 2.3, 0xf0648c, 0, 1.75, 0, 24).scale.z = 0.6;
    [-2.4, 2.4].forEach((x) => { S(g, 0.7, 0x57b36a, x, 0.7, 0.8); S(g, 0.2, 0xffd34e, x, 1.45, 0.8, true); });
  }],
  [/nutrition|alternative medicine|expo/i, (g) => { // herb mortar and fruit
    C(g, 1.7, 1, 1.8, 0xb9b2a6, -0.4, 0.9, 0); T(g, 1.7, 0.18, 0x8f877b, -0.4, 1.8, 0).rotation.x = Math.PI / 2;
    C(g, 0.28, 0.4, 2.8, 0x8a5a3a, 0.3, 2.6, 0).rotation.z = -0.55;
    for (let i = 0; i < 5; i++) { const leaf = S(g, 0.6, 0x57b36a, -1.3 + i * 0.35, 2 + (i % 2) * 0.3, 0); leaf.scale.set(0.6, 1.2, 0.3); leaf.rotation.z = 0.8 - i * 0.3; }
    [0xf08a2b, 0xd83d4b, 0x8fce45].forEach((c, i) => S(g, 0.55, c, 1.2 + i * 0.5, 0.55, 1.4 - i * 0.4));
  }],
];

const WEDDINGS: [RegExp, (g: G) => void][] = [
  [/theme/i, (g) => { // flower arch
    T(g, 2.2, 0.25, 0x57b36a, 0, 2.4, 0);
    for (let i = 0; i < 14; i++) { const a = i * Math.PI / 7; S(g, 0.42, [0xff7fa8, 0xffffff, 0xb78be0][i % 3], Math.cos(a) * 2.2, 2.4 + Math.sin(a) * 2.2, 0.15); }
  }],
  [/cultur|tradition|religio/i, (g) => { // mandap with sacred fire
    B(g, 4.4, 0.4, 3.8, 0xb8323f, 0, 0.2);
    [-1.8, 1.8].forEach((x) => [-1.5, 1.5].forEach((z) => C(g, 0.18, 0.18, 3, 0xf0b429, x, 1.9, z)));
    C(g, 0.4, 2.9, 1.5, 0xd8434f, 0, 4.1, 0, 4).rotation.y = Math.PI / 4; S(g, 0.35, 0xffd34e, 0, 5.1, 0, true);
    B(g, 0.9, 0.4, 0.9, 0x9a5a3a, 0, 0.6, 0); C(g, 0, 0.35, 0.9, 0xff8a1f, 0, 1.25, 0, 8);
  }],
  [/destination/i, (g) => { // globe and aeroplane
    C(g, 0.9, 1.2, 0.5, 0x8a5a3a, 0, 0.25, 0); S(g, 1.8, 0x3f9fd8, 0, 2.3, 0);
    [[-0.8, 2.9, 1.4], [0.7, 2, 1.55], [0.2, 3.5, 1.1]].forEach(([x, y, z]) => S(g, 0.55, 0x57b36a, x, y, z).scale.set(1, 0.7, 0.45));
    B(g, 2, 0.4, 0.4, 0xffffff, 0.6, 5, 0.6); B(g, 0.5, 0.12, 2, 0xe4576b, 0.6, 5, 0.6); B(g, 0.3, 0.7, 0.12, 0xe4576b, -0.3, 5.4, 0.6);
  }],
  [/luxur|royal/i, (g) => { // giant diamond ring
    T(g, 1.7, 0.35, 0xf0b429, 0, 2.1, 0);
    C(g, 1.2, 0, 1.3, 0xbdeeff, 0, 4.5, 0, 8); C(g, 0.7, 1.2, 0.5, 0xe8fbff, 0, 5.4, 0, 8);
  }],
  [/budget|intimate/i, (g) => { // candlelit table for two
    C(g, 1.5, 1.5, 0.2, 0xfff4f0, 0, 1.5, 0, 24); C(g, 0.15, 0.6, 1.4, 0xb8323f, 0, 0.7, 0);
    [-2.2, 2.2].forEach((x) => { B(g, 0.9, 0.2, 0.9, 0xc98a52, x, 0.9, 0); B(g, 0.15, 1.8, 0.9, 0xc98a52, x * 1.18, 1.3, 0); });
    C(g, 0.12, 0.12, 0.8, 0xfff0b8, 0, 2, 0); S(g, 0.2, 0xffa52f, 0, 2.55, 0, true);
  }],
  [/eco|sustain/i, (g) => { // leaf canopy under a tree
    C(g, 0.35, 0.55, 3, 0x8a5a3a, 0, 1.5, -0.6);
    [[0, 4.2, 1.7], [-1.4, 3.4, 1.1], [1.4, 3.4, 1.1]].forEach(([x, y, r]) => S(g, r, 0x4aa65a, x, y, -0.6));
    [-1.8, -0.9, 0.9, 1.8].forEach((x) => { B(g, 0.6, 0.5, 0.6, 0xc98a52, x, 0.3, 1.2); S(g, 0.3, 0xff8fb0, x, 0.8, 1.2); });
  }],
];

/** Returns a building for this name, or undefined so the old building is used. */
function special(categoryName: string, name: string): G | undefined {
  const list = /wedding/i.test(categoryName) ? WEDDINGS : /festival|health/i.test(categoryName) ? LANDMARKS : [];
  const match = list.find(([re]) => re.test(name));
  if (!match) return undefined;
  const g = new THREE.Group();
  match[1](g);
  return g;
}

/* ---------- shared props for all other categories ---------- */
const W = 0xffffff, K = 0x2b2f3a, R = 0xe4576b, Y = 0xf0b429, U = 0x4a90c2, N = 0x57b36a, O = 0x8a5a3a, P = 0x9676ad, F = 0xd9a177;
const flat = Math.PI / 2;
const roof = (g: G, r: number, h: number, c: number, y: number, x = 0) => { C(g, 0, r, h, c, x, y, 0, 4).rotation.y = Math.PI / 4; };
const wheels = (g: G, r: number, y: number) => [-1.5, 1.5].forEach((x) => { T(g, r, 0.22, K, x, y, 0.9); });
const legs = (g: G, c: number) => [-1.5, 1.5].forEach((x) => { B(g, 0.2, 1.8, 0.2, c, x, 0.9, 0); });

const PROPS: Record<string, (g: G) => void> = {
  screen: (g) => { legs(g, K); B(g, 4.6, 2.8, 0.3, K, 0, 3, 0); B(g, 4.2, 2.4, 0.1, U, 0, 3, 0.2); B(g, 0.9, 1.3, 0.7, O, 1.6, 0.65, 1.5); },
  table: (g) => { C(g, 1.7, 1.7, 0.25, O, 0, 1.5, 0, 24); C(g, 0.3, 0.7, 1.4, K, 0, 0.7, 0); for (let i = 0; i < 6; i++) B(g, 0.7, 1.3, 0.7, U, Math.cos(i * 1.047) * 2.5, 0.65, Math.sin(i * 1.047) * 2.2); },
  rocket: (g) => { C(g, 0.9, 0.9, 3, W, 0, 2.4, 0); C(g, 0, 0.9, 1.4, R, 0, 4.6, 0); S(g, 0.4, U, 0, 3, 0.8); [-1, 1].forEach((x) => { B(g, 0.6, 1.3, 0.2, R, x, 1.3, 0); }); C(g, 0.7, 0, 0.9, 0xff8a1f, 0, 0.45, 0); },
  booths: (g) => { [[-1.6, 0, R], [1.6, 0, U], [0, 1.8, Y]].forEach(([x, z, c]) => { B(g, 1.7, 1.1, 1.1, F, x, 0.55, z); [-0.75, 0.75].forEach((d) => B(g, 0.1, 1.2, 0.1, W, x + d, 1.7, z)); B(g, 2, 0.3, 1.5, c, x, 2.4, z); }); },
  cake: (g) => { [[2.2, 0.6, 0xff8fb0], [1.6, 1.8, W], [1, 3, 0xff8fb0]].forEach(([r, y, c]) => { C(g, r, r, 1.2, c, 0, y, 0, 24); }); C(g, 0.1, 0.1, 0.9, U, 0, 4.1, 0); S(g, 0.22, 0xffa52f, 0, 4.7, 0, true); },
  peaks: (g) => { [[-1.2, 2, 3.6], [1.3, 1.7, 2.8]].forEach(([x, r, h]) => { C(g, 0, r, h, 0x7d8a75, x, h / 2, 0, 7); C(g, 0, r * 0.35, h * 0.35, W, x, h * 0.84, 0, 7); }); B(g, 0.08, 1.2, 0.08, O, -1.2, 4, 0); B(g, 0.9, 0.5, 0.08, R, -0.75, 4.35, 0); },
  books: (g) => { [R, U, Y, N, P].forEach((c, i) => { B(g, 3.4 - i * 0.2, 0.65, 2.4, c, 0, 0.4 + i * 0.68, 0).rotation.y = (i % 2 ? 1 : -1) * 0.18; }); S(g, 0.6, R, 0, 4.1, 0); },
  trophy: (g) => { B(g, 2, 0.8, 2, O, 0, 0.4, 0); C(g, 0.3, 0.6, 1.4, Y, 0, 1.5, 0); C(g, 1.5, 0.5, 2, Y, 0, 3.2, 0, 24); [-1.4, 1.4].forEach((x) => { T(g, 0.6, 0.15, Y, x, 3.4, 0); }); },
  network: (g) => { [[-2, 1], [2, 1.2], [0, 4.6], [-1.6, 3.6], [1.8, 3.4]].forEach(([x, y]) => { const l = Math.hypot(x, y - 2.5); B(g, l, 0.1, 0.1, K, x / 2, (y + 2.5) / 2, 0).rotation.z = Math.atan2(y - 2.5, x); S(g, 0.55, U, x, y, 0); }); S(g, 0.85, R, 0, 2.5, 0); },
  palm: (g) => { B(g, 2.6, 1.6, 2, F, 0.8, 0.8, 0); roof(g, 2.2, 1.4, Y, 2.3, 0.8); C(g, 0.18, 0.28, 4, O, -1.8, 2, 0, 8); for (let i = 0; i < 6; i++) { const a = i * 1.047; B(g, 1.8, 0.12, 0.5, N, -1.8 + Math.cos(a) * 0.8, 4.1, -Math.sin(a) * 0.8).rotation.y = a; } },
  ball: (g) => { C(g, 1.6, 2, 0.6, N, 0, 0.3, 0); S(g, 2, W, 0, 2.6, 0); [[0, 2.6, 2], [-1.3, 3.6, 1.2], [1.3, 3.6, 1.2], [-1, 1.4, 1.45], [1, 1.4, 1.45]].forEach(([x, y, z]) => { S(g, 0.45, K, x, y, z - 0.2); }); },
  mic: (g) => { C(g, 1.3, 1.5, 0.3, K, 0, 0.15, 0); C(g, 0.15, 0.15, 2.6, K, 0, 1.6, 0); C(g, 0.75, 0.45, 1.4, P, 0, 3.4, 0); S(g, 1.05, 0xc8c8d0, 0, 4.6, 0); T(g, 1.07, 0.1, Y, 0, 4.6, 0).rotation.x = flat; },
  laptop: (g) => { B(g, 4.4, 0.3, 3, 0xc8c8d0, 0, 0.3, 0.5); B(g, 4.4, 2.8, 0.25, K, 0, 1.8, -1); B(g, 3.9, 2.3, 0.1, 0x3fd0c0, 0, 1.8, -0.82); B(g, 3.4, 0.1, 1.5, K, 0, 0.5, 0.3); },
  chart: (g) => { [1.2, 2.2, 3.2, 4.6].forEach((h, i) => { B(g, 0.9, h, 0.9, [U, P, Y, N][i], -1.8 + i * 1.2, h / 2, 0); }); B(g, 4.6, 0.18, 0.18, R, 0, 3.4, 0.7).rotation.z = 0.6; },
  balloons: (g) => { [[-1.4, 3.4, R], [0, 4.6, Y], [1.4, 3.6, U], [-0.5, 2.9, P], [0.8, 2.6, N]].forEach(([x, y, c]) => { S(g, 0.8, c, x, y, 0).scale.y = 1.2; B(g, 0.05, y - 0.8, 0.05, K, x / 2, (y - 0.8) / 2, 0).rotation.z = -Math.atan(x / y); }); B(g, 1, 0.8, 1, R, 0, 0.4, 0); },
  cradle: (g) => { [-2, 2].forEach((x) => { B(g, 0.25, 3.8, 0.25, O, x, 1.9, 0); [-0.6, 0.6].forEach((d) => B(g, 0.06, 2.3, 0.06, Y, x * 0.6 + d * 0.2, 2.6, d)); }); B(g, 4.4, 0.25, 0.25, O, 0, 3.8, 0); B(g, 2.8, 0.7, 1.6, 0xff8fb0, 0, 1.3, 0); S(g, 0.45, F, -0.6, 1.95, 0); },
  house: (g) => { B(g, 3.6, 2.2, 3, 0xfff0dc, 0, 1.1, 0); roof(g, 3.1, 1.8, R, 3.1); B(g, 0.9, 1.4, 0.1, O, 0, 0.7, 1.55); T(g, 0.5, 0.14, N, 0, 1.8, 1.6); },
  camera: (g) => { legs(g, O); B(g, 4, 2.4, 1.6, K, 0, 2.9, 0); B(g, 1.2, 0.5, 1, K, -1, 4.3, 0); C(g, 1, 1, 0.8, 0xc8c8d0, 0.4, 2.9, 1.1, 24).rotation.x = flat; S(g, 0.65, U, 0.4, 2.9, 1.35); },
  clock: (g) => { B(g, 2, 0.5, 2, O, 0, 0.25, 0); C(g, 2, 2, 0.6, Y, 0, 2.6, 0, 32).rotation.x = flat; C(g, 1.7, 1.7, 0.1, W, 0, 2.6, 0.35, 32).rotation.x = flat; B(g, 0.15, 1.2, 0.1, K, 0, 3.1, 0.5); B(g, 0.9, 0.15, 0.1, K, 0.4, 2.6, 0.5); },
  gift: (g) => { B(g, 3, 2.4, 3, P, 0, 1.2, 0); B(g, 3.3, 0.5, 3.3, P, 0, 2.6, 0); B(g, 0.6, 3, 3.4, Y, 0, 1.45, 0); [-0.6, 0.6].forEach((x) => { T(g, 0.55, 0.2, Y, x, 3.4, 0); }); },
  mask: (g) => { legs(g, O); [[-1.2, 3.2, Y], [1.2, 2.6, U]].forEach(([x, y, c]) => { S(g, 1.3, c, x, y, 0).scale.set(1, 1.25, 0.45); [-0.45, 0.45].forEach((d) => S(g, 0.22, K, x + d, y + 0.35, 0.6)); T(g, 0.45, 0.12, K, x, y - 0.6, 0.55).scale.y = 0.4; }); },
  pool: (g) => { B(g, 5, 0.6, 3.8, W, 0, 0.3, 0); B(g, 4.4, 0.1, 3.2, 0x3fc4e0, 0, 0.65, 0); T(g, 0.8, 0.3, R, -0.8, 0.95, 0.4).rotation.x = flat; C(g, 0.08, 0.08, 2.6, O, 1.7, 1.9, -1); C(g, 0, 1.4, 0.8, Y, 1.7, 3.4, -1, 10); },
  tree: (g) => { C(g, 0.35, 0.55, 2.6, O, 0, 1.3, 0); [[0, 3.9, 1.7], [-1.3, 3, 1.1], [1.3, 3, 1.1]].forEach(([x, y, r]) => { S(g, r, N, x, y, 0); }); B(g, 2.4, 0.25, 0.8, F, 0, 0.8, 1.8); },
  cup: (g) => { C(g, 1.1, 1.1, 0.15, W, 0, 0.1, 0); C(g, 0.15, 0.15, 2.2, W, 0, 1.2, 0); C(g, 1.9, 0.1, 2, 0xf06a8a, 0, 3.2, 0, 24); S(g, 0.45, N, 0.5, 4.4, 0); B(g, 0.12, 2.4, 0.12, Y, -0.6, 4.3, 0).rotation.z = 0.4; },
  hall: (g) => { B(g, 5, 0.5, 3.6, 0xd9d2c4, 0, 0.25, 0); B(g, 4.2, 2.4, 2.4, 0xf1d9b0, 0, 1.7, -0.4); [-1.8, -0.6, 0.6, 1.8].forEach((x) => { C(g, 0.22, 0.22, 2.4, W, x, 1.7, 1.2); }); B(g, 5, 0.4, 3.6, R, 0, 3.1, 0); roof(g, 2.4, 1.2, R, 3.9); },
  grad: (g) => { C(g, 1.2, 1.4, 1.8, K, 0, 1.6, 0, 24); B(g, 4.4, 0.3, 4.4, K, 0, 2.7, 0).rotation.y = 0.785; S(g, 0.3, Y, 0, 3, 0); B(g, 0.12, 1.6, 0.12, Y, 2.2, 2, 0.6); S(g, 0.3, Y, 2.2, 1.2, 0.6); },
  flask: (g) => { C(g, 0.6, 2, 2.6, 0xbfe6f2, 0, 1.3, 0, 24); C(g, 0.6, 0.6, 1.4, 0xbfe6f2, 0, 3.3, 0); T(g, 1.45, 0.3, N, 0, 1, 0).rotation.x = flat; [[0, 4.5, 0.4], [0.6, 5.2, 0.3]].forEach(([x, y, r]) => { S(g, r, N, x, y, 0); }); },
  disco: (g) => { B(g, 4.6, 0.4, 3.6, P, 0, 0.2, 0); [-2.2, 2.2].forEach((x) => { B(g, 0.2, 4.6, 0.2, K, x, 2.3, -1); }); B(g, 4.6, 0.2, 0.2, K, 0, 4.6, -1); S(g, 0.9, 0xdde6f5, 0, 3.5, -1, true); [[-1, R], [1, U]].forEach(([x, c]) => { C(g, 0.1, 0.6, 1.5, c, x, 1.15, 0.4); S(g, 0.35, F, x, 2.2, 0.4); }); },
  star: (g) => { B(g, 2.4, 0.7, 2, R, 0, 0.35, 0); S(g, 0.9, Y, 0, 2.9, 0); for (let i = 0; i < 5; i++) { const a = flat + i * 1.257; C(g, 0, 0.65, 1.7, Y, Math.cos(a) * 1.4, 2.9 + Math.sin(a) * 1.4, 0, 4).rotation.z = a - flat; } },
  clap: (g) => { B(g, 4.4, 2.6, 0.5, K, 0, 1.6, 0); B(g, 4.4, 0.6, 0.6, W, 0, 3.3, 0); B(g, 4.4, 0.6, 0.6, K, -0.1, 4.3, 0).rotation.z = 0.22; [-1.5, 0, 1.5].forEach((x) => { B(g, 0.6, 0.62, 0.65, K, x, 3.3, 0); B(g, 3, 0.15, 0.1, W, 0, 1.6 + x * 0.4, 0.3); }); },
  temple: (g) => { B(g, 4, 1.8, 3, 0xf3dfb8, 0, 0.9, 0); [1.5, 1.15, 0.8, 0.45].forEach((r, i) => { C(g, r * 0.75, r, 0.8, 0xf29f3a, 0, 2.2 + i * 0.8, 0, 8); }); S(g, 0.3, Y, 0, 5.3, 0); B(g, 1, 1.3, 0.1, R, 0, 0.65, 1.55); },
  mosque: (g) => { B(g, 3.6, 2, 3, W, 0, 1, 0); S(g, 1.5, N, 0, 2.3, 0); [-2.3, 2.3].forEach((x) => { C(g, 0.3, 0.3, 4, W, x, 2, 0); C(g, 0, 0.5, 0.9, N, x, 4.45, 0); }); S(g, 0.25, Y, 0, 4.1, 0); },
  church: (g) => { B(g, 3, 2.2, 3, W, 0.6, 1.1, 0); roof(g, 2.6, 1.5, O, 2.9, 0.6); B(g, 1.3, 3.6, 1.3, W, -1.6, 1.8, 0.8); roof(g, 1.1, 1.3, O, 4.2, -1.6); B(g, 0.15, 1, 0.15, Y, -1.6, 5.3, 0.8); B(g, 0.65, 0.15, 0.15, Y, -1.6, 5.4, 0.8); },
  gurudwara: (g) => { B(g, 4.4, 2.2, 3.2, W, 0, 1.1, 0); S(g, 1.3, Y, 0, 2.7, 0); C(g, 0, 0.3, 1, Y, 0, 4.4, 0); [-1.8, 1.8].forEach((x) => { S(g, 0.55, Y, x, 2.5, 0.8); }); B(g, 0.1, 5, 0.1, Y, 2.8, 2.5, 1); B(g, 0.9, 0.55, 0.08, 0xff8a1f, 3.3, 4.7, 1); },
  wheel: (g) => { B(g, 2, 0.8, 1.6, O, 0, 0.4, 0); T(g, 1.9, 0.28, Y, 0, 2.9, 0); S(g, 0.45, Y, 0, 2.9, 0); for (let i = 0; i < 4; i++) B(g, 3.8, 0.18, 0.18, Y, 0, 2.9, 0).rotation.z = i * 0.785; },
  lotus: (g) => { C(g, 2.6, 2.6, 0.25, U, 0, 0.12, 0, 32); for (let i = 0; i < 8; i++) { const a = i * 0.785; const p = S(g, 1, 0xff8fb0, Math.cos(a) * 1.2, 1.1, Math.sin(a) * 1.2); p.scale.set(1, 0.35, 0.55); p.rotation.set(0, -a, 0.5); } S(g, 0.6, Y, 0, 1.4, 0, true); },
  globe: (g) => { C(g, 0.9, 1.2, 0.5, O, 0, 0.25, 0); S(g, 1.9, U, 0, 2.5, 0); [[-0.8, 3.1, 1.5], [0.8, 2.2, 1.6], [0.2, 3.8, 1.1]].forEach(([x, y, z]) => { S(g, 0.6, N, x, y, z).scale.set(1, 0.7, 0.45); }); T(g, 2.4, 0.1, Y, 0, 2.5, 0).rotation.x = 1.3; },
  gear: (g) => { T(g, 1.6, 0.5, 0x8d97a8, 0, 2.6, 0); for (let i = 0; i < 8; i++) { const a = i * 0.785; B(g, 0.8, 0.7, 0.8, 0x8d97a8, Math.cos(a) * 2.2, 2.6 + Math.sin(a) * 2.2, 0).rotation.z = a; } C(g, 0.5, 0.5, 1, Y, 0, 2.6, 0).rotation.x = flat; },
  easel: (g) => { [-1.5, 1.5].forEach((x) => { B(g, 0.2, 4.4, 0.2, O, x * 0.8, 2.2, 0).rotation.z = x * 0.12; }); B(g, 3.4, 2.6, 0.2, W, 0, 2.8, 0.2); S(g, 0.55, Y, -0.8, 3.4, 0.3).scale.z = 0.2; C(g, 0, 1.2, 1.4, N, 0.4, 2.4, 0.4, 3).scale.z = 0.1; },
  cloche: (g) => { C(g, 1.5, 0.8, 1.2, O, 0, 0.6, 0); C(g, 2.6, 2.6, 0.2, W, 0, 1.3, 0, 32); S(g, 1.9, 0xc8c8d0, 0, 1.4, 0).scale.y = 0.85; S(g, 0.35, Y, 0, 3.2, 0); },
  hanger: (g) => { [-2.3, 2.3].forEach((x) => { B(g, 0.2, 4, 0.2, K, x, 2, 0); }); B(g, 4.8, 0.2, 0.2, K, 0, 4, 0); [R, U, Y, P].forEach((c, i) => { C(g, 0.15, 0.65, 2.3, c, -1.6 + i * 1.07, 2.6, 0); }); },
  ring: (g) => { T(g, 1.7, 0.35, Y, 0, 2.1, 0); C(g, 1.2, 0, 1.3, 0xbdeeff, 0, 4.5, 0, 8); C(g, 0.7, 1.2, 0.5, W, 0, 5.4, 0, 8); },
  factory: (g) => { B(g, 4.6, 1.8, 3, 0xc98a6a, 0, 0.9, 0); [-1.5, 0, 1.5].forEach((x) => { roof(g, 1.1, 0.9, U, 2.25, x); }); [1.2, 2].forEach((x) => { C(g, 0.3, 0.35, 3.4, R, x, 2.8, -1); S(g, 0.45, W, x + 0.3, 5, -1); }); },
  arch: (g) => { [-2.2, 2.2].forEach((x) => { B(g, 0.45, 3.6, 0.45, R, x, 1.8, 0); }); for (let i = 0; i < 12; i++) [0, 1].forEach((r) => B(g, 0.4, 0.4, 0.5, (i + r) % 2 ? K : W, -2.2 + i * 0.4, 3.5 + r * 0.4, 0)); B(g, 4.4, 0.1, 0.15, Y, 0, 1.3, 0); },
  dumbbell: (g) => { legs(g, K); C(g, 0.25, 0.25, 4.4, 0xc8c8d0, 0, 2.4, 0).rotation.z = flat; [-2, -1.4, 1.4, 2].forEach((x) => { const r = Math.abs(x) > 1.6 ? 0.8 : 1.2; C(g, r, r, 0.5, K, x, 2.4, 0, 24).rotation.z = flat; }); },
  gamepad: (g) => { legs(g, P); B(g, 3.4, 2, 0.8, K, 0, 2.8, 0); [-1.8, 1.8].forEach((x) => { S(g, 1.1, K, x, 2.4, 0).scale.z = 0.45; }); B(g, 0.9, 0.28, 0.2, W, -1.3, 2.9, 0.55); B(g, 0.28, 0.9, 0.2, W, -1.3, 2.9, 0.55); [[1, 2.9, R], [1.7, 3.2, Y]].forEach(([x, y, c]) => { S(g, 0.28, c, x, y, 0.5); }); },
  bike: (g) => { wheels(g, 1, 1.2); B(g, 3, 0.25, 0.25, R, 0, 1.3, 0.9); B(g, 2.1, 0.25, 0.25, R, -0.6, 2, 0.9).rotation.z = 0.75; B(g, 2.1, 0.25, 0.25, R, 0.7, 2, 0.9).rotation.z = -0.75; B(g, 0.9, 0.25, 0.5, K, -0.3, 2.8, 0.9); B(g, 0.25, 0.9, 1.2, K, 1.4, 2.8, 0.9); },
  car: (g) => { C(g, 2.8, 3, 0.4, 0xc8c8d0, 0, 0.2, 0, 32); B(g, 4.6, 1, 2, R, 0, 1.3, 0); B(g, 2.4, 0.9, 1.8, 0xbfe6f2, -0.3, 2.2, 0); B(g, 2.5, 0.2, 1.9, R, -0.3, 2.75, 0); wheels(g, 0.45, 0.95); },
  vintage: (g) => { B(g, 2, 0.9, 1.8, N, 1.2, 1.4, 0); B(g, 2.2, 2.2, 1.8, N, -1, 2, 0); B(g, 1.6, 0.9, 1.85, 0xfff0c9, -1, 2.5, 0); B(g, 2.6, 0.25, 2, K, -1, 3.2, 0); wheels(g, 0.7, 0.95); [-0.6, 0.6].forEach((z) => S(g, 0.3, Y, 2.3, 1.7, z, true)); },
  charger: (g) => { B(g, 1.8, 4, 1.2, W, -0.8, 2, 0); B(g, 1.3, 1, 0.1, U, -0.8, 3.1, 0.65); B(g, 0.35, 1, 0.1, N, -0.7, 1.9, 0.65).rotation.z = -0.5; B(g, 0.35, 1, 0.1, N, -0.9, 1.2, 0.65).rotation.z = -0.5; T(g, 1, 0.15, K, 0.6, 1.8, 0); B(g, 0.6, 0.9, 0.4, N, 1.7, 1.8, 0); },
  cones: (g) => { B(g, 5, 0.1, 3.8, 0x555b66, 0, 0.05, 0); for (let i = -2; i <= 2; i++) { const z = i % 2 ? 1 : -1; C(g, 0.1, 0.6, 1.6, 0xff8a1f, i * 1.1, 0.9, z); C(g, 0.28, 0.37, 0.3, W, i * 1.1, 0.95, z); } },
  megaphone: (g) => { legs(g, K); C(g, 1.8, 0.4, 3.4, R, 0.2, 2.8, 0, 24).rotation.z = -flat; T(g, 1.8, 0.18, W, 1.9, 2.8, 0).rotation.y = flat; B(g, 0.4, 1.3, 0.4, K, -0.8, 1.9, 0); },
  ballot: (g) => { B(g, 3.2, 2.6, 2.4, U, 0, 1.3, 0); B(g, 3.5, 0.3, 2.7, W, 0, 2.75, 0); B(g, 1.6, 0.1, 0.3, K, 0, 2.95, 0); B(g, 1.3, 1.8, 0.1, W, 0, 3.8, 0).rotation.z = 0.15; T(g, 0.5, 0.12, N, 0, 1.4, 1.25); },
  ribbon: (g) => { B(g, 4, 2.8, 1.6, W, 0, 1.4, -1); B(g, 4.3, 0.4, 1.9, U, 0, 3, -1); [-2.4, 2.4].forEach((x) => { C(g, 0.18, 0.25, 1.8, Y, x, 0.9, 1.4); }); B(g, 4.8, 0.35, 0.1, R, 0, 1.6, 1.4); [-0.4, 0.4].forEach((x) => { T(g, 0.35, 0.14, R, x, 1.9, 1.5); }); },
  flag: (g) => { B(g, 2.4, 0.6, 2.4, W, -1.4, 0.3, 0); C(g, 0.12, 0.12, 5.4, 0x8d97a8, -1.4, 3, 0); [0xff9933, W, 0x138808].forEach((c, i) => { B(g, 3, 0.6, 0.1, c, 0.2, 5.2 - i * 0.6, 0); }); T(g, 0.22, 0.05, 0x1a3a8a, 0.2, 4.6, 0.1); },
  monument: (g) => { B(g, 5, 0.4, 2.4, 0xd9b68a, 0, 0.2, 0); [-1.7, 1.7].forEach((x) => { B(g, 1.4, 3.4, 1.6, 0xe6c9a0, x, 2.1, 0); }); B(g, 5, 1.1, 1.8, 0xe6c9a0, 0, 4.35, 0); B(g, 3.6, 0.5, 1.5, 0xd9b68a, 0, 5.15, 0); },
  shield: (g) => { B(g, 3.6, 2.4, 0.5, U, 0, 3.2, 0); C(g, 2.55, 0, 2, U, 0, 1, 0, 4).scale.z = 0.2; S(g, 0.9, Y, 0, 3.1, 0.3).scale.z = 0.3; [-2.4, 2.4].forEach((x) => { B(g, 0.2, 4.6, 0.2, Y, x, 2.3, 0); }); },
  bulb: (g) => { C(g, 0.8, 0.8, 1.2, 0x8d97a8, 0, 1.2, 0); C(g, 1, 0.8, 0.8, 0xffe27a, 0, 2.2, 0); S(g, 1.7, 0xffe27a, 0, 3.7, 0, true); B(g, 1.6, 0.6, 1.6, K, 0, 0.3, 0); },
  jar: (g) => { C(g, 1.7, 1.7, 3, 0xbfe6f2, 0, 1.5, 0, 24); C(g, 1.85, 1.85, 0.4, R, 0, 3.2, 0, 24); [-0.8, 0, 0.8].forEach((x) => { C(g, 0.55, 0.55, 0.2, Y, x, 1 + x * x, 1.7).rotation.x = flat; }); C(g, 0.65, 0.65, 0.2, Y, 0, 4.3, 0).rotation.x = flat; },
  drop: (g) => { S(g, 1.6, 0xd83d4b, 0, 1.8, 0); C(g, 0, 1.38, 2.2, 0xd83d4b, 0, 3.7, 0, 24); B(g, 0.4, 1.3, 0.2, W, 0, 1.8, 1.6); B(g, 1.3, 0.4, 0.2, W, 0, 1.8, 1.6); },
  gavel: (g) => { B(g, 3, 0.6, 2.2, O, 0.6, 0.3, 0); C(g, 0.9, 0.9, 2.6, O, -0.5, 2.8, 0).rotation.z = 0.8; B(g, 3.4, 0.45, 0.45, F, 0.6, 1.7, 0).rotation.z = -0.77; },
  tent: (g) => { C(g, 0, 2.6, 3.2, 0xf4f8f8, 0, 1.6, 0, 4).rotation.y = Math.PI / 4; B(g, 0.45, 1.4, 0.15, R, 0, 1.3, 1.75); B(g, 1.4, 0.45, 0.15, R, 0, 1.3, 1.75); [-2.4, 2.4].forEach((x) => { B(g, 1, 0.9, 1, F, x, 0.45, 1.5); }); },
  crown: (g) => { C(g, 1.8, 2.2, 1, P, 0, 0.5, 0); C(g, 1.7, 1.5, 1.2, Y, 0, 2, 0, 24); for (let i = 0; i < 6; i++) { const x = Math.cos(i * 1.047) * 1.5, z = Math.sin(i * 1.047) * 1.5; C(g, 0, 0.4, 1.3, Y, x, 3.2, z); S(g, 0.22, R, x, 3.95, z); } },
  mirror: (g) => { B(g, 3.4, 1.4, 1.4, 0xffc6d6, 0, 0.7, 0); T(g, 1.6, 0.25, Y, 0, 3.2, 0); C(g, 1.5, 1.5, 0.1, 0xcfeaff, 0, 3.2, 0, 32).rotation.x = flat; [-1.2, -0.4, 1].forEach((x, i) => { C(g, 0.25, 0.25, 0.8, [R, P, N][i], x, 1.8, 0.4); }); },
  runway: (g) => { B(g, 1.8, 0.6, 4.6, W, 0, 0.3, 0.4); B(g, 4.6, 3.4, 0.3, P, 0, 1.7, -2); C(g, 0.15, 0.7, 1.9, R, 0, 1.55, 0.8); S(g, 0.4, F, 0, 2.9, 0.8); [-1.7, 1.7].forEach((x) => [0, 1.6].forEach((z) => B(g, 0.6, 0.9, 0.6, K, x, 0.45, z))); },
  tower: (g) => { B(g, 2.6, 5, 2.2, 0xf1d9b0, -0.6, 2.5, 0); B(g, 1.8, 3, 1.8, 0xc9d8f0, 1.6, 1.5, 0.4); for (let i = 0; i < 4; i++) [-1.3, -0.6, 0.1].forEach((x) => B(g, 0.45, 0.6, 0.1, U, x, 1 + i * 1.1, 1.15)); B(g, 2.8, 0.3, 2.4, R, -0.6, 5.15, 0); },
  chef: (g) => { C(g, 1.5, 1.5, 1.8, W, 0, 1.5, 0, 24); [[-1.2, 3, 0], [1.2, 3, 0], [0, 3.5, 0], [0, 3, 1]].forEach(([x, y, z]) => { S(g, 1.25, W, x, y, z); }); B(g, 3.4, 0.5, 2.6, R, 0, 0.35, 0); },
  plane: (g) => { C(g, 0.7, 0.7, 4, W, 0, 3, 0).rotation.z = flat; S(g, 0.7, W, 2, 3, 0); B(g, 1.1, 0.18, 5, R, 0.2, 3, 0); B(g, 0.8, 1.5, 0.18, R, -1.8, 3.8, 0); C(g, 0.1, 0.2, 2.6, 0x8d97a8, 0, 1.3, 0); B(g, 1.6, 0.9, 0.7, O, 1.2, 0.45, 1.7); },
  speaker: (g) => { [-1.3, 1.3].forEach((x) => { B(g, 2.2, 4, 1.6, K, x, 2, 0); T(g, 0.75, 0.2, Y, x, 1.4, 0.85); T(g, 0.4, 0.14, R, x, 3.1, 0.85); }); },
  robot: (g) => { B(g, 2.4, 2.2, 1.6, 0x8d97a8, 0, 1.9, 0); B(g, 2, 1.5, 1.5, 0xc8c8d0, 0, 4, 0); [-0.45, 0.45].forEach((x) => { S(g, 0.25, 0x3fd0c0, x, 4.1, 0.8, true); B(g, 0.6, 0.9, 0.7, K, x * 1.5, 0.45, 0); B(g, 0.4, 1.8, 0.4, K, x * 3.6, 1.9, 0); }); C(g, 0.06, 0.06, 0.7, K, 0, 5.1, 0); S(g, 0.2, R, 0, 5.5, 0, true); },
  wheat: (g) => { [-1.7, 0, 1.7].forEach((x) => { C(g, 0.8, 0.35, 2.6, 0xe2b23f, x, 1.3, 0, 9); T(g, 0.55, 0.14, O, x, 1.2, 0).rotation.x = flat; for (let k = 0; k < 5; k++) S(g, 0.28, Y, x + Math.cos(k * 1.256) * 0.55, 2.75, Math.sin(k * 1.256) * 0.55); }); },
  crates: (g) => { [[-1.3, 0.5, R], [1.3, 0.5, N], [0, 1.6, Y]].forEach(([x, y, c]) => { B(g, 2.2, 1, 1.8, F, x, y, 0); [-0.6, 0, 0.6].forEach((d) => S(g, 0.42, c, x + d, y + 0.65, 0.2)); }); },
  cow: (g) => { B(g, 3, 1.6, 1.5, W, -0.3, 2, 0); B(g, 1.1, 1.1, 1.1, W, 1.7, 2.8, 0); B(g, 0.5, 0.5, 1.12, 0xffb3a8, 2.1, 2.55, 0); [-1.4, 0.8].forEach((x) => [-0.5, 0.5].forEach((z) => B(g, 0.35, 1.3, 0.35, K, x, 0.65, z))); B(g, 1, 0.9, 1.55, K, -0.7, 2.2, 0); [-0.4, 0.4].forEach((z) => C(g, 0, 0.15, 0.6, Y, 1.6, 3.6, z)); },
  sprout: (g) => { C(g, 1.8, 1.3, 1.4, 0xc0603a, 0, 0.7, 0); C(g, 0.2, 0.2, 2.4, N, 0, 2.5, 0); [-1, 1].forEach((s) => { const l = S(g, 1.3, N, s * 1.1, 3.8, 0); l.scale.set(1, 0.45, 0.4); l.rotation.z = s * 0.45; }); },
  tractor: (g) => { B(g, 2.4, 1.1, 1.5, N, 0.9, 1.7, 0); B(g, 1.7, 2, 1.6, N, -1, 2.4, 0); B(g, 1.3, 1, 1.65, 0xbfe6f2, -1, 2.7, 0); C(g, 0.15, 0.15, 1.4, K, 1.4, 2.9, 0); T(g, 1.1, 0.35, K, -1.2, 1.45, 0.95); T(g, 0.55, 0.25, K, 1.6, 0.8, 0.95); },
  milk: (g) => { [[-1, 1], [1.2, 0.75]].forEach(([x, k]) => { C(g, k, k, 2.6 * k, 0xc8c8d0, x, 1.3 * k, 0); C(g, k * 0.5, k, 0.8 * k, 0xc8c8d0, x, 3 * k, 0); C(g, k * 0.62, k * 0.62, 0.4 * k, U, x, 3.6 * k, 0); }); S(g, 0.6, W, 0.3, 0.4, 1.6); },
};

/* One prop per format, in the same order as categoryFormats.ts ("-" = has its own building above). */
const PLAN: Record<string, string> = {
  "CAT-01": "- - - - - - ribbon",
  "CAT-02": "screen table rocket booths cake peaks books trophy network palm ball mic laptop robot chart",
  "CAT-03": "cake ring balloons star cradle house camera clock gift mask pool tree cup",
  "CAT-04": "guitarStage hall grad balloons arch laptop network trophy screen flask",
  "CAT-05": "speaker mic mask disco star clap trophy runway camera",
  "CAT-06": "temple mosque church gurudwara wheel lotus globe",
  "CAT-07": "gear easel books house rocket cloche hanger ring factory grad",
  "CAT-08": "ball arch trophy peaks dumbbell gamepad bike car flag",
  "CAT-09": "megaphone ballot ribbon flag monument bulb screen globe hall shield",
  "CAT-10": "jar cloche gift bulb drop arch gavel tent",
  "CAT-11": "runway crown camera hanger lotus mirror star booths",
  "CAT-12": "screen laptop rocket booths network globe trophy gamepad",
  "CAT-14": "tower table cloche cup chef trophy globe plane",
  "CAT-15": "runway clap trophy mic speaker screen star",
  "CAT-16": "screen laptop rocket chart network gamepad robot",
  "CAT-18": "tower balloons table hall tree mic booths",
  "CAT-19": "wheat crates cow books sprout tractor milk",
  "CAT-20": "booths rocket cones bike arch vintage charger gear",
};
PROPS.guitarStage = (g) => { B(g, 4.6, 0.5, 3.4, P, 0, 0.25, 0); S(g, 1.2, 0xc4713b, 0, 1.7, 0).scale.z = 0.35; S(g, 0.85, 0xc4713b, 0, 2.95, 0).scale.z = 0.4; S(g, 0.32, K, 0, 2.1, 0.4); B(g, 0.35, 2.2, 0.25, O, 0, 4.4, 0); B(g, 0.65, 0.65, 0.3, K, 0, 5.6, 0); };

/** Returns a building for this subcategory, or undefined so the old building is used. */
export function landmark(categoryName: string, name: string): G | undefined {
  const own = special(categoryName, name);
  if (own) return own;
  const cat = CATEGORIES.find((c) => c.name === categoryName);
  if (!cat) return undefined;
  const key = PLAN[cat.id]?.split(" ")[cat.formats.findIndex((f) => f.name === name)];
  const build = key ? PROPS[key] : undefined;
  if (!build) return undefined;
  const g = new THREE.Group();
  build(g);
  return g;
}