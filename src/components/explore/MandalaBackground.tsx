const RINGS = [
  { n: 12, r: 90, len: 120, w: 34, color: "#d9728a" },
  { n: 16, r: 200, len: 130, w: 34, color: "#e8a46a" },
  { n: 20, r: 320, len: 140, w: 34, color: "#f1cf7a" },
  { n: 24, r: 440, len: 100, w: 30, color: "#d9728a" },
];

const mask = "radial-gradient(closest-side, #000 55%, transparent 100%)";

export default function MandalaBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#fdf1ec 0%,#fbe4db 100%)" }} />
      <svg viewBox="-550 -550 1100 1100" className="absolute left-1/2 top-1/2 w-[1100px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-20" style={{ maskImage: mask, WebkitMaskImage: mask }} fill="none" strokeWidth={1.5}>
        {RINGS.map((ring) => (
          <g key={ring.r} stroke={ring.color}>
            {Array.from({ length: ring.n }, (_, i) => (
              <path key={i} d={`M0 ${-ring.r} Q ${ring.w} ${-ring.r - ring.len / 2} 0 ${-ring.r - ring.len} Q ${-ring.w} ${-ring.r - ring.len / 2} 0 ${-ring.r}`} transform={`rotate(${(i * 360) / ring.n})`} />
            ))}
          </g>
        ))}
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(60% 50% at 50% 45%, rgba(255,255,255,.55), transparent 70%)" }} />
    </div>
  );
}
