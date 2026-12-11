import {
  Activity, Bed, Bug, CigaretteOff, Dumbbell, FlaskConical, Gauge, HeartPulse, Microscope,
  Moon, ScanLine, Wind, type LucideProps,
} from "lucide-react";
import type { IconKey } from "@/content/care";

/** Lungs glyph drawn on Lucide's 24px grid so it matches the icon set. */
export function LungsIcon({ size = 24, strokeWidth = 1.75, className, ...rest }: LucideProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
      className={className} aria-hidden="true" {...(rest as React.SVGProps<SVGSVGElement>)}
    >
      <path d="M12 3v8" />
      <path d="M12 11c-1 1.2-2.2 1.8-3.6 2.2" />
      <path d="M12 11c1 1.2 2.2 1.8 3.6 2.2" />
      <path d="M8.6 6.3C6.4 6 4 8.6 3.4 12.8c-.6 4 .1 6.7 2.1 7.1 2.4.5 4.9-.9 5.4-3.4.3-1.6.3-4.4-.2-7.4-.3-1.6-1-2.7-2.1-2.8Z" />
      <path d="M15.4 6.3c2.2-.3 4.6 2.3 5.2 6.5.6 4-.1 6.7-2.1 7.1-2.4.5-4.9-.9-5.4-3.4-.3-1.6-.3-4.4.2-7.4.3-1.6 1-2.7 2.1-2.8Z" />
    </svg>
  );
}

function AirwayIcon(p: LucideProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size ?? 24} height={p.size ?? 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.strokeWidth ?? 1.75} strokeLinecap="round" className={p.className} aria-hidden="true">
      <path d="M12 2v6" /><path d="M12 8 7 13v8" /><path d="M12 8l5 5v8" /><path d="M7 16l-3 3" /><path d="M17 16l3 3" /><path d="M9.5 5h5" />
    </svg>
  );
}
function PleuraIcon(p: LucideProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size ?? 24} height={p.size ?? 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.strokeWidth ?? 1.75} strokeLinecap="round" className={p.className} aria-hidden="true">
      <path d="M8 3.5C5 4 3 8 3 13s1.4 7.5 4 7.5 3.5-2 3.5-5V6.5C10.5 4.5 9.6 3.3 8 3.5Z" />
      <path d="M16 3.5c3 .5 5 4.5 5 9.5s-1.4 7.5-4 7.5-3.5-2-3.5-5V6.5c0-2 .9-3.2 2.5-3Z" strokeDasharray="2 2.4" />
    </svg>
  );
}
function OxygenIcon(p: LucideProps) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={p.size ?? 24} height={p.size ?? 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={p.strokeWidth ?? 1.75} strokeLinecap="round" strokeLinejoin="round" className={p.className} aria-hidden="true">
      <rect x="6" y="6" width="12" height="15" rx="3" /><path d="M9 3h6" /><path d="M12 3v3" /><circle cx="12" cy="13.5" r="3" />
    </svg>
  );
}

const map: Record<IconKey, React.ComponentType<LucideProps>> = {
  lungs: LungsIcon,
  airway: AirwayIcon,
  wind: Wind,
  moon: Moon,
  heart: HeartPulse,
  bug: Bug,
  scan: ScanLine,
  cig: CigaretteOff,
  gauge: Gauge,
  scope: Microscope,
  pleura: PleuraIcon,
  flask: FlaskConical,
  xray: ScanLine,
  bed: Bed,
  rehab: Dumbbell,
  oxygen: OxygenIcon,
  dayCare: Bed,
  feno: Activity,
};

export function Icon({ name, ...props }: { name: IconKey } & LucideProps) {
  const C = map[name];
  return <C strokeWidth={1.75} aria-hidden="true" {...props} />;
}
