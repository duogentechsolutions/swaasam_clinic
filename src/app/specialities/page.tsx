import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { services, specialities } from "@/content/care";
import { getCondition, inline } from "@/content/conditions";
import { inCity, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata = pageMeta({
  title: `Specialities: Lung & Respiratory Care${inCity}`,
  description: "Interventional pulmonology, asthma and COPD care, sleep medicine, critical care, infections and TB, ILD, lung function testing, smoking cessation and pulmonary rehabilitation.",
  path: "/specialities",
});

const groups = ["Diagnostics", "Procedures", "Treatment & Recovery"] as const;

export default function Specialities() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/specialities", label: "Specialities" }]}
        eyebrow="What we treat"
        title="Our specialities"
        lead="Expert care across the full range of respiratory and lung conditions, from first symptoms to advanced procedures."
      />

      <nav aria-label="Specialities" className="sticky top-[4.5rem] z-30 border-b border-line bg-white/90 backdrop-blur-xl">
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {specialities.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a href={`#${s.slug}`} className="inline-block rounded-full border border-line px-4 py-1.5 text-sm font-medium text-ink/80 transition-colors hover:border-teal hover:text-teal">{s.title}</a>
            </li>
          ))}
          <li className="shrink-0"><a href="#diagnostics" className="inline-block rounded-full bg-navy px-4 py-1.5 text-sm font-medium text-white">Diagnostics &amp; services</a></li>
        </ul>
      </nav>

      <section className="section-y">
        <div className="container-x space-y-6">
          {specialities.map((s, i) => {
            const rel = s.related ? getCondition(s.related) : undefined;
            return (
              <Reveal key={s.slug}>
                <article id={s.slug} className="grid scroll-mt-40 gap-8 rounded-2xl border border-line bg-white p-7 transition-shadow duration-500 hover:shadow-card md:grid-cols-12 md:p-10">
                  <div className="md:col-span-5">
                    <div className="flex items-center gap-4">
                      <span className="grid size-14 place-items-center rounded-2xl bg-sage-50 text-teal"><Icon name={s.icon} size={26} /></span>
                      <span className="font-display text-sm font-bold text-muted tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <h2 className="mt-6 text-2xl font-extrabold md:text-[1.75rem]">{s.title}</h2>
                    <p className="mt-2 font-medium text-teal">{s.short}</p>
                  </div>
                  <div className="md:col-span-7">
                    <p className="text-lg leading-relaxed text-muted">{s.body}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {s.includes.map((x) => (
                        <li key={x} className="flex gap-3">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage text-teal"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>
                          <span className="text-navy">{x}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                      {rel && (
                        <Link href={`/conditions/${rel.slug}`} className="group inline-flex items-center gap-2 font-semibold text-teal hover:text-teal-700">
                          About {inline(rel.name)} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </Link>
                      )}
                      <Link href="/book" className="group inline-flex items-center gap-2 font-semibold text-navy hover:text-teal">
                        Book a consultation <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="diagnostics" className="section-y scroll-mt-32 border-y border-line bg-sage-50/60" aria-labelledby="diag-title">
        <div className="container-x">
          <SectionHeader id="diag-title" eyebrow="Diagnostic & treatment services" title="Under one roof, so answers come sooner." lead="Investigations, procedures and recovery programmes available at the clinic." />
          <div className="space-y-14">
            {groups.map((g) => (
              <div key={g}>
                <h3 className="eyebrow !text-navy">{g}</h3>
                <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {services.filter((s) => s.group === g).map((s, i) => (
                    <Reveal as="li" key={s.slug} delay={(i % 3) * 0.06} className="flex flex-col rounded-2xl border border-line bg-white p-7">
                      <span className="grid size-12 place-items-center rounded-xl bg-sage-50 text-teal"><Icon name={s.icon} size={22} /></span>
                      <h4 className="mt-5 font-display text-lg font-bold text-navy">{s.title}</h4>
                      <p className="mt-2 flex-1 leading-relaxed text-muted">{s.desc}</p>
                      {s.prep && (
                        <p className="mt-5 flex gap-2 rounded-xl bg-canvas p-4 text-sm leading-relaxed text-ink/80">
                          <Info className="mt-0.5 size-4 shrink-0 text-teal" aria-hidden="true" />
                          <span><strong className="font-semibold text-navy">Preparing:</strong> {s.prep}</span>
                        </p>
                      )}
                    </Reveal>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="pt-20 md:pt-28"><CtaBand /></div>
    </>
  );
}
