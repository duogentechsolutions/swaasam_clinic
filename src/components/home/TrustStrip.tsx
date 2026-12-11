import { Icon } from "@/components/ui/Icon";
import type { IconKey } from "@/content/care";
import { Reveal } from "@/components/ui/Reveal";

const items: { icon: IconKey; title: string; sub: string }[] = [
  { icon: "scope", title: "Interventional Pulmonology", sub: "Bronchoscopy & thoracoscopy" },
  { icon: "gauge", title: "Advanced Diagnostics", sub: "PFT, FeNO, DLCO & sleep study" },
  { icon: "heart", title: "Critical Care", sub: "Respiratory failure expertise" },
  { icon: "dayCare", title: "Day Care", sub: "Same-day procedures & discharge" },
];

export function TrustStrip() {
  return (
    <div className="container-x relative z-10 -mt-16 md:-mt-20">
      <Reveal>
        <ul className="grid grid-cols-1 divide-y divide-line rounded-2xl border border-line bg-white shadow-lift sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {items.map((it, i) => (
            <li key={it.title} className={`flex items-center gap-4 p-5 md:p-6 ${i < 2 ? "sm:border-b sm:border-line lg:border-b-0" : ""} ${i % 2 === 0 ? "sm:border-r sm:border-line lg:border-r-0" : ""}`}>
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sage-50 text-teal">
                <Icon name={it.icon} size={22} />
              </span>
              <div>
                <p className="font-display text-[0.95rem] font-bold text-navy">{it.title}</p>
                <p className="mt-0.5 text-sm text-muted">{it.sub}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
