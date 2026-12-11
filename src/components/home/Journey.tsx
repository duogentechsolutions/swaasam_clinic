"use client";

import { motion } from "motion/react";
import { CalendarCheck, ClipboardCheck, Stethoscope, Route } from "lucide-react";
import { journey } from "@/content/care";

const icons = [CalendarCheck, Stethoscope, ClipboardCheck, Route];

export function Journey() {
  return (
    <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
      <motion.span
        aria-hidden="true"
        className="absolute left-6 right-6 top-6 hidden h-px origin-left bg-gradient-to-r from-teal via-teal/60 to-teal/20 md:block"
        initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
      />
      {journey.map((s, i) => {
        const I = icons[i];
        return (
          <motion.li
            key={s.title} className="relative"
            initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="relative grid size-12 place-items-center rounded-full bg-teal text-white ring-8 ring-canvas">
              <I className="size-5" aria-hidden="true" />
            </span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-teal">Step {i + 1}</p>
            <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{s.desc}</p>
          </motion.li>
        );
      })}
    </ol>
  );
}
