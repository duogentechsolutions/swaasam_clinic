import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { qualifications, site, stats } from "@/content/site";
import { Portrait } from "@/components/art/Portrait";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

export function DoctorIntro() {
  const d = site.doctor;
  return (
    <section className="section-y" aria-labelledby="doctor-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Portrait id="intro" className="aspect-[4/4.6] w-full shadow-lift" />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">Meet your specialist</p>
            <h2 id="doctor-title" className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08]">{d.name}</h2>
            <p className="mt-2 text-lg font-medium text-teal">{d.designation}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              {d.name} is an interventional pulmonologist with {d.years} years of practice in respiratory medicine. Trained in pulmonology
              with an MD and DNB, and fellowship-trained in both interventional pulmonology and sleep medicine, {d.firstName} brings advanced
              procedures and everyday lung care together, from the first consultation to bronchoscopy, thoracoscopy and critical care.
            </p>
          </Reveal>
          <Reveal delay={0.14}>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {qualifications.map((q) => (
                <li key={q.title} className="flex gap-3 text-[0.95rem]">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage text-teal"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>
                  <span className="font-medium text-navy">{q.title}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2}>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white p-5">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <Counter value={s.value} className="font-display text-3xl font-extrabold tracking-tight text-navy" />
                    <span className="mt-1 block text-xs leading-snug text-muted">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.26}>
            <Link href="/about" className="group mt-10 inline-flex items-center gap-2 font-semibold text-teal hover:text-teal-700">
              More about {d.firstName}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
