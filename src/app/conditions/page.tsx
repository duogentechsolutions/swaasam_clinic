import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { conditions } from "@/content/conditions";
import { inCity, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Emergency } from "@/components/ui/Emergency";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: `Conditions Treated: Cough, Asthma, COPD, Sleep Apnoea${inCity}`,
  description: "Patient-friendly guides to persistent cough, breathlessness, wheezing, asthma, COPD, sleep apnoea, ILD, tuberculosis and pleural effusion: symptoms, causes, diagnosis and treatment.",
  path: "/conditions",
});

const groups = [
  { kind: "symptom" as const, title: "Symptoms", lead: "Common breathing concerns and what they can mean." },
  { kind: "condition" as const, title: "Conditions", lead: "Respiratory diseases diagnosed and treated at the clinic." },
];

export default function Conditions() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/conditions", label: "Conditions" }]}
        eyebrow="Patient information"
        title="Conditions we treat"
        lead="Clear, reassuring guidance on common respiratory symptoms and conditions: what they are, how they're diagnosed, and when to see a specialist."
      />
      <section className="section-y">
        <div className="container-x space-y-20">
          {groups.map((g) => (
            <div key={g.kind} className="grid gap-8 lg:grid-cols-12">
              <Reveal className="lg:col-span-4">
                <h2 className="text-3xl font-extrabold">{g.title}</h2>
                <p className="mt-3 text-lg text-muted">{g.lead}</p>
              </Reveal>
              <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {conditions.filter((c) => c.kind === g.kind).map((c, i) => (
                  <Reveal as="li" key={c.slug} delay={(i % 2) * 0.06}>
                    <Link href={`/conditions/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-[box-shadow,border-color,transform] duration-500 ease-[var(--ease-soft)] hover:-translate-y-1 hover:border-teal/30 hover:shadow-lift">
                      <span className="flex items-start justify-between gap-4">
                        <h3 className="text-lg font-bold group-hover:text-teal">{c.name}</h3>
                        <ArrowUpRight className="size-5 shrink-0 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <p className="mt-2 leading-relaxed text-muted">{c.summary}</p>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            </div>
          ))}
          <Emergency />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
