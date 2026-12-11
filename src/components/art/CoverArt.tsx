import type { Article } from "@/content/articles";

const S = "#a6dad5";

function Motif({ v }: { v: Article["art"] }) {
  switch (v) {
    case "airway":
      return (
        <g fill="none" stroke={S}>
          {[24, 40, 56, 72, 88, 104].map((r, i) => (
            <circle key={r} cx="290" cy="130" r={r} strokeOpacity={0.75 - i * 0.11} strokeWidth={i === 1 ? 2.2 : 1.2} />
          ))}
          <path d="M60 40v70l-30 40M60 110l30 40M30 150v70M90 150v70" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      );
    case "sleep":
      return (
        <g fill="none" stroke={S}>
          <path d="M318 46a44 44 0 1 0 30 76 36 36 0 0 1-30-76Z" strokeOpacity="0.85" strokeWidth="1.6" />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${168 + i * 26}C60 ${140 + i * 26} 110 ${196 + i * 26} 170 ${168 + i * 26}S280 ${140 + i * 26} 400 ${168 + i * 26}`} strokeOpacity={0.6 - i * 0.16} strokeWidth="1.4" />
          ))}
          {[[80, 60], [130, 92], [210, 48]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="1.6" fill={S} stroke="none" opacity="0.7" />
          ))}
        </g>
      );
    case "smoke":
      return (
        <g fill="none" stroke={S} strokeLinecap="round">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M${150 + i * 34} 240C${120 + i * 34} 190 ${200 + i * 34} 160 ${160 + i * 34} 110S${190 + i * 34} 40 ${170 + i * 34} 10`} strokeOpacity={0.6 - i * 0.12} strokeWidth="1.4" strokeDasharray={i % 2 ? "3 7" : undefined} />
          ))}
          <path d="M40 200h86" strokeOpacity="0.8" strokeWidth="1.6" />
          <path d="M40 220h86" strokeOpacity="0.4" strokeWidth="1.2" />
        </g>
      );
    case "copd":
      return (
        <g fill="none" stroke={S}>
          <path d="M60 230C110 200 150 170 190 130" strokeOpacity="0.6" strokeWidth="1.8" />
          {[[200, 118, 18], [228, 96, 14], [236, 128, 12], [212, 146, 13], [252, 108, 10], [190, 92, 11], [258, 140, 9], [226, 70, 9], [276, 120, 8]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} strokeOpacity={0.85 - i * 0.06} strokeWidth="1.3" />
          ))}
        </g>
      );
    case "test":
      return (
        <g fill="none" stroke={S}>
          <path d="M50 210H360M50 210V30" strokeOpacity="0.45" />
          {[70, 110, 150].map((y) => <path key={y} d={`M50 ${y}H360`} strokeOpacity="0.12" />)}
          <path d="M50 210L78 50C110 62 250 150 340 210" strokeOpacity="0.95" strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 210C120 250 280 250 340 210" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="4 5" transform="translate(0 -6)" />
          <circle cx="78" cy="50" r="3.5" fill={S} stroke="none" />
        </g>
      );
    default:
      return (
        <g fill="none" stroke={S}>
          <path d="M190 60c-20-14-56 6-70 50-12 38-12 80 2 98 14 18 46 14 60-6 10-14 12-60 8-142Z" strokeOpacity="0.8" strokeWidth="1.5" />
          <path d="M210 60c20-14 56 6 70 50 12 38 12 80-2 98-14 18-46 14-60-6-10-14-12-60-8-142Z" strokeOpacity="0.8" strokeWidth="1.5" />
          <path d="M200 10v56M200 66l-20 24M200 66l20 24" strokeOpacity="0.7" strokeWidth="1.5" />
        </g>
      );
  }
}

export function CoverArt({ variant, className = "" }: { variant: Article["art"]; className?: string }) {
  const k = `cv-${variant}`;
  return (
    <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={k} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b2236" />
          <stop offset="1" stopColor="#0f4a55" />
        </linearGradient>
        <radialGradient id={`${k}-g`} cx="70%" cy="40%" r="60%">
          <stop offset="0" stopColor="#3fa3a3" stopOpacity="0.35" />
          <stop offset="1" stopColor="#3fa3a3" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${k}-p`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#fff" strokeOpacity="0.05" />
        </pattern>
      </defs>
      <rect width="400" height="260" fill={`url(#${k})`} />
      <rect width="400" height="260" fill={`url(#${k}-p)`} />
      <rect width="400" height="260" fill={`url(#${k}-g)`} />
      <Motif v={variant} />
    </svg>
  );
}
