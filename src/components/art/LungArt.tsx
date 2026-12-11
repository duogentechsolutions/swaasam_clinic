/**
 * Anatomical lung illustration: outlines, trachea and a procedurally grown
 * bronchial tree (deterministic, so server and client render identically).
 */

type Seg = { d: string; depth: number };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function grow(x: number, y: number, ang: number, len: number, depth: number, r: () => number, out: Seg[], leaves: [number, number][]) {
  if (depth === 0) {
    leaves.push([x, y]);
    return;
  }
  const rad = (ang * Math.PI) / 180;
  const x2 = x + Math.cos(rad) * len;
  const y2 = y + Math.sin(rad) * len;
  const cx = x + Math.cos(rad) * len * 0.5 + (r() - 0.5) * len * 0.3;
  const cy = y + Math.sin(rad) * len * 0.5 + (r() - 0.5) * len * 0.3;
  out.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, depth });
  const spread = 20 + r() * 14;
  grow(x2, y2, ang - spread * (0.75 + r() * 0.5), len * (0.7 + r() * 0.08), depth - 1, r, out, leaves);
  grow(x2, y2, ang + spread * (0.75 + r() * 0.5), len * (0.7 + r() * 0.08), depth - 1, r, out, leaves);
}

const LEFT = "M186 128C160 104 116 128 96 186C78 240 74 304 90 346C104 382 150 384 176 362C192 346 194 300 192 250C190 200 192 150 186 128Z";
const RIGHT = "M214 128C240 104 284 128 304 186C322 240 326 304 310 346C296 382 252 384 230 366C218 354 214 336 226 318C236 304 222 292 212 282C208 230 208 160 214 128Z";

const tree = (() => {
  const out: Seg[] = [];
  const leaves: [number, number][] = [];
  const r = rng(7);
  grow(168, 186, 118, 46, 6, r, out, leaves);
  grow(166, 184, 222, 30, 4, r, out, leaves);
  grow(232, 186, 62, 46, 6, r, out, leaves);
  grow(234, 184, -42, 30, 4, r, out, leaves);
  return { out, leaves };
})();

export function LungArt({ id = "lung", className = "", rings = true }: { id?: string; className?: string; rings?: boolean }) {
  const k = id.replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg viewBox="0 0 400 420" className={className} role="img" aria-label="Illustration of the lungs and bronchial tree">
      <defs>
        <radialGradient id={`${k}-fill`} cx="50%" cy="55%" r="55%">
          <stop offset="0" stopColor="#3fa3a3" stopOpacity="0.32" />
          <stop offset="1" stopColor="#167d83" stopOpacity="0.04" />
        </radialGradient>
        <radialGradient id={`${k}-halo`} cx="50%" cy="55%" r="50%">
          <stop offset="0" stopColor="#3fa3a3" stopOpacity="0.28" />
          <stop offset="1" stopColor="#3fa3a3" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${k}-clip`}>
          <path d={LEFT} />
          <path d={RIGHT} />
        </clipPath>
        <filter id={`${k}-glow`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      <ellipse cx="200" cy="250" rx="190" ry="170" fill={`url(#${k}-halo)`} />
      {rings && (
        <g fill="none" stroke="#a6dad5" strokeOpacity="0.12">
          <circle cx="200" cy="245" r="168" strokeDasharray="2 6" />
          <circle cx="200" cy="245" r="196" />
        </g>
      )}

      <g className="animate-breathe" style={{ transformOrigin: "200px 250px", transformBox: "view-box" }}>
        <g filter={`url(#${k}-glow)`}>
          <path d={LEFT} fill={`url(#${k}-fill)`} stroke="#a6dad5" strokeOpacity="0.7" strokeWidth="1.6" />
          <path d={RIGHT} fill={`url(#${k}-fill)`} stroke="#a6dad5" strokeOpacity="0.7" strokeWidth="1.6" />

          {/* trachea */}
          <path d="M193 26V150M207 26V150" stroke="#a6dad5" strokeOpacity="0.8" strokeWidth="1.6" fill="none" />
          <g stroke="#a6dad5" strokeOpacity="0.45" strokeWidth="1.2">
            {Array.from({ length: 10 }, (_, i) => (
              <path key={i} d={`M193 ${36 + i * 11.5}h14`} />
            ))}
          </g>
          {/* main bronchi */}
          <path d="M193 150C190 166 180 178 168 186M207 150C210 166 220 178 232 186" stroke="#a6dad5" strokeOpacity="0.85" strokeWidth="2.4" fill="none" strokeLinecap="round" />

          <g clipPath={`url(#${k}-clip)`} fill="none" stroke="#a6dad5" strokeLinecap="round">
            {tree.out.map((s, i) => (
              <path key={i} d={s.d} strokeWidth={0.5 + s.depth * 0.32} strokeOpacity={0.25 + s.depth * 0.1} />
            ))}
          </g>
        </g>
        <g clipPath={`url(#${k}-clip)`} fill="#d5f0ec">
          {tree.leaves.map(([x, y], i) => (
            <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={i % 5 === 0 ? 2.2 : 1.3} opacity={i % 5 === 0 ? 0.9 : 0.5} />
          ))}
        </g>
      </g>
    </svg>
  );
}
