import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { specialities } from "@/content/care";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";

export function SpecialitiesGrid() {
  return (
    <section className="section-y border-y border-line bg-white" aria-labelledby="spec-title">
      <div className="container-x">
        <SectionHeader
          id="spec-title"
          eyebrow="Our specialities"
          title="Complete care for the lungs, under one specialist."
          lead="From long-term conditions like asthma and COPD to advanced procedures, every part of respiratory care is covered."
          action={<Button href="/specialities" variant="secondary" arrow>View all specialities</Button>}
        />
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
          {specialities.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 5) * 0.06} className="bg-white">
              <Link href={`/specialities#${s.slug}`} className="group relative flex h-full items-start gap-4 p-5 transition-colors duration-300 hover:bg-sage-50 sm:flex-col sm:gap-0 sm:p-6 xl:p-7">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl sm:size-12 bg-sage-50 text-teal transition-all duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-0.5 group-hover:bg-teal group-hover:text-white">
                  <Icon name={s.icon} size={22} />
                </span>
                <span className="flex flex-1 flex-col self-stretch">
                <h3 className="text-[1.05rem] font-bold leading-snug sm:mt-6">{s.title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-muted sm:mt-2">{s.short}</p>
                <span className="mt-6 hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-teal">
                  Learn more
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
