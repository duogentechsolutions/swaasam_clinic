import { ArrowUpRight, Quote } from "lucide-react";
import { site, testimonials } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

/**
 * Real, consented testimonials only. With none on file, the section points
 * patients to independent public reviews rather than inventing any.
 */
export function Voices() {
  return (
    <section className="section-y border-y border-line bg-white" aria-labelledby="voices-title">
      <div className="container-x">
        <SectionHeader id="voices-title" eyebrow="Patient voices" title="Trust, earned one patient at a time." />
        {testimonials.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal as="li" key={i} delay={i * 0.08} className="flex flex-col rounded-2xl border border-line bg-canvas p-8">
                <Quote className="size-8 text-teal/40" aria-hidden="true" />
                <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-navy">“{t.quote}”</blockquote>
                <p className="mt-6 text-sm font-semibold text-navy">{t.name}</p>
                {t.context && <p className="text-sm text-muted">{t.context}</p>}
              </Reveal>
            ))}
          </ul>
        ) : (
          <Reveal className="grid items-center gap-8 rounded-2xl border border-line bg-canvas p-8 md:grid-cols-[1fr_auto] md:p-12">
            <div className="flex gap-6">
              <Quote className="hidden size-10 shrink-0 text-teal/40 sm:block" aria-hidden="true" />
              <div>
                <p className="font-display text-2xl font-bold leading-snug text-navy">Read what patients say, in their own words.</p>
                <p className="mt-3 max-w-xl leading-relaxed text-muted">
                  We only publish patient feedback that is genuine and shared with consent. Independent reviews from patients of {site.clinic} are available on Google.
                </p>
              </div>
            </div>
            <a
              href={site.reviewsUrl} target="_blank" rel="noopener noreferrer"
              className="group inline-flex h-12 items-center gap-2 justify-self-start rounded-full border border-navy/15 bg-white px-6 font-semibold text-navy transition-colors hover:border-teal hover:text-teal"
            >
              Read Google reviews
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </Reveal>
        )}
      </div>
    </section>
  );
}
