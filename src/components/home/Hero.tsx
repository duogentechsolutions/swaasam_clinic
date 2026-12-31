"use client";

import { motion } from "motion/react";
import { BadgeCheck, Microscope, MoonStar } from "lucide-react";
import { site } from "@/content/site";
import { LungArt } from "@/components/art/LungArt";
import { Portrait } from "@/components/art/Portrait";
import { Button } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;
const up = (d: number) => ({
  initial: { opacity: 0, y: 26 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay: d, ease },
});

export function Hero() {
  const d = site.doctor;
  // White badge text needs a dark backing over the photo.
  const badgeBg = site.portrait ? "bg-navy/85" : "bg-white/8";
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_70%_at_75%_45%,rgb(22_125_131/0.5),transparent_70%),radial-gradient(40%_50%_at_0%_100%,rgb(22_125_131/0.18),transparent)]" />

      <div className="container-x grid items-center gap-12 pb-28 pt-14 md:pb-36 md:pt-20 lg:min-h-[min(48rem,calc(100svh-7rem))] lg:grid-cols-12 lg:gap-8 lg:pb-40">
        <div className="lg:col-span-7">
          <motion.p {...up(0.05)} className="eyebrow inline-flex items-center gap-3 !text-teal-200">
            <span className="h-px w-8 bg-teal-200/60" /> Specialist respiratory &amp; lung care
          </motion.p>
          <h1 id="hero-title" className="mt-6 text-[clamp(2.75rem,6vw,4.6rem)] font-extrabold leading-[0.98] !text-white">
            <motion.span {...up(0.12)} className="block">Breathe better.</motion.span>
            <motion.span {...up(0.22)} className="block bg-gradient-to-r from-teal-200 via-[#7fcfc8] to-teal-400 bg-clip-text text-transparent">
              Live healthier.
            </motion.span>
          </h1>
          <motion.p {...up(0.32)} className="mt-7 max-w-xl text-lg leading-relaxed text-white/75">
            Advanced diagnosis and personalised treatment for every breathing concern, from a persistent cough to complex lung disease, led by
            interventional pulmonologist {d.name}.
          </motion.p>
          <motion.div {...up(0.42)} className="mt-9 flex flex-wrap gap-3">
            <Button href="/book" arrow>Book an Appointment</Button>
            <Button href="/specialities" variant="outlineLight">Explore Specialities</Button>
          </motion.div>
          <motion.ul {...up(0.52)} className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/70">
            {[d.qualifications, `${d.years}+ years' experience`, `Reg. No. ${d.registration}`].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <BadgeCheck className="size-4 text-teal-200" aria-hidden="true" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.15, ease }}
          className="relative mx-auto aspect-[4/4.2] w-full max-w-[34rem] lg:col-span-5 lg:max-w-none"
        >
          {site.portrait ? (
            <div className="absolute inset-[6%]">
              <Portrait priority className="h-full w-full shadow-2xl" />
            </div>
          ) : (
            <LungArt id="hero" className="absolute inset-0 h-full w-full" />
          )}

          <motion.div
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 0.8, ease }}
            className={`absolute left-0 sm:left-[2%] ${site.portrait ? "-top-[11%] sm:-top-[4%]" : "top-[16%]"}`}
          >
            <div className={`animate-float rounded-2xl border border-white/12 ${badgeBg} p-4 pr-6 backdrop-blur-md`}>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-teal/30 text-teal-200"><Microscope className="size-5" aria-hidden="true" /></span>
                <div>
                  <p className="font-display text-2xl font-extrabold leading-none">3000+</p>
                  <p className="mt-1 text-xs text-white/65">Bronchoscopies performed</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, delay: 1, ease }}
            className={`absolute right-0 sm:right-[2%] ${site.portrait ? "bottom-[7%]" : "bottom-[12%]"}`}
          >
            <div className={`animate-float rounded-2xl border border-white/12 ${badgeBg} p-4 pr-6 backdrop-blur-md [animation-delay:-3.5s]`}>
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-teal/30 text-teal-200"><MoonStar className="size-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-sm font-semibold">Fellowship-trained</p>
                  <p className="mt-0.5 text-xs text-white/65">Interventional Pulmonology · Sleep Medicine</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3, duration: 1 }}
            className="absolute bottom-[2%] left-[8%] flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.2em] text-white/45"
          >
            <span className="size-1.5 animate-pulse rounded-full bg-teal-200" /> Breathe in · breathe out
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
