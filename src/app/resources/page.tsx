import { ChevronDown } from "lucide-react";
import { faqs } from "@/content/articles";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { ArticleBrowser } from "@/components/ArticleBrowser";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: "Patient Resources: Lung Health Articles & FAQs",
  description: "Guides on asthma, COPD, sleep apnoea, quitting smoking and lung function tests, plus answers to common questions about visiting a pulmonologist.",
  path: "/resources",
});

export default function Resources() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero
        crumbs={[{ href: "/resources", label: "Resources" }]}
        eyebrow="Learn"
        title="Patient resources"
        lead="Articles, guides and practical advice on lung health, breathing and preventive care."
      />
      <section className="section-y">
        <div className="container-x"><ArticleBrowser /></div>
      </section>

      <section className="section-y border-t border-line bg-white" aria-labelledby="faq-title">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title" className="mt-4 text-[clamp(2rem,4vw,2.75rem)] font-extrabold leading-[1.1]">Frequently asked questions</h2>
            <p className="mt-4 text-lg text-muted">Practical answers before your visit.</p>
          </Reveal>
          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((f) => (
              <details key={f.q} className="group py-1">
                <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-lg py-5 font-display text-lg font-bold text-navy transition-colors hover:text-teal">
                  {f.q}
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-180 group-open:border-teal group-open:bg-teal group-open:text-white">
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </span>
                </summary>
                <p className="pb-6 pr-14 leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <div className="pt-20 md:pt-28"><CtaBand /></div>
    </>
  );
}
