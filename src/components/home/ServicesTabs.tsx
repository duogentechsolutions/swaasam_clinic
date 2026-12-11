"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { services, type Service } from "@/content/care";
import { Icon } from "@/components/ui/Icon";

const groups: Service["group"][] = ["Diagnostics", "Procedures", "Treatment & Recovery"];

export function ServicesTabs() {
  const [tab, setTab] = useState<Service["group"]>("Diagnostics");
  const list = services.filter((s) => s.group === tab);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : groups.length - 1)) % groups.length;
    setTab(groups[n]);
    document.getElementById(`tab-${n}`)?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Service categories" className="inline-flex flex-wrap gap-1 rounded-full border border-line bg-white p-1.5">
        {groups.map((g, i) => (
          <button
            key={g} id={`tab-${i}`} role="tab" type="button"
            aria-selected={tab === g} aria-controls="services-panel" tabIndex={tab === g ? 0 : -1}
            onClick={() => setTab(g)} onKeyDown={(e) => onKey(e, i)}
            className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${tab === g ? "text-white" : "text-ink/70 hover:text-navy"}`}
          >
            {tab === g && <motion.span layoutId="svc-pill" className="absolute inset-0 rounded-full bg-navy" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
            <span className="relative">{g}</span>
          </button>
        ))}
      </div>

      <div id="services-panel" role="tabpanel" aria-labelledby={`tab-${groups.indexOf(tab)}`} className="mt-10">
        <AnimatePresence mode="wait">
          <motion.ul
            key={tab}
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {list.map((s) => (
              <li key={s.slug} className="group rounded-2xl border border-line bg-white p-6 transition-[box-shadow,border-color,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:border-teal/30 hover:shadow-lift md:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-xl bg-sage-50 text-teal"><Icon name={s.icon} size={22} /></span>
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-muted">{s.group}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </div>
  );
}
