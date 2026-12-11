import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarCheck, CircleAlert, ClipboardList, HeartPulse, Search, Stethoscope, UserRound } from "lucide-react";
import { conditions, getCondition, inline } from "@/content/conditions";
import { site } from "@/content/site";
import { inCity, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Emergency } from "@/components/ui/Emergency";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

export const dynamicParams = false;
export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCondition((await params).slug);
  if (!c) return {};
  return pageMeta({
    title: `${c.name}: Symptoms, Causes & Treatment${inCity}`,
    description: `${c.summary} Learn the symptoms, causes, diagnosis and treatment of ${inline(c.name)}, and when to see a pulmonologist.`,
    path: `/conditions/${c.slug}`,
  });
}

export default async function ConditionPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCondition((await params).slug);
  if (!c) notFound();

  const sections = [
    { id: "symptoms", title: "Common symptoms", icon: Stethoscope, items: c.symptoms },
    { id: "causes", title: "Causes & risk factors", icon: Search, items: c.causes },
    { id: "diagnosis", title: "How it is diagnosed", icon: ClipboardList, items: c.diagnosis },
    { id: "treatment", title: "Treatment approaches", icon: HeartPulse, items: c.treatment },
    { id: "consult", title: "When to see a pulmonologist", icon: UserRound, items: c.consult },
  ];
  const related = conditions.filter((x) => x.slug !== c.slug && x.kind === c.kind).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          name: `${c.name}: symptoms, causes and treatment`,
          url: `${site.url}/conditions/${c.slug}`,
          about: {
            "@type": c.kind === "condition" ? "MedicalCondition" : "MedicalSignOrSymptom",
            name: c.name,
            ...(c.kind === "condition" ? { signOrSymptom: c.symptoms.map((s) => ({ "@type": "MedicalSignOrSymptom", name: s })) } : {}),
          },
          audience: { "@type": "Patient" },
          publisher: { "@id": `${site.url}/#clinic` },
        }}
      />
      <PageHero crumbs={[{ href: "/conditions", label: "Conditions" }, { href: `/conditions/${c.slug}`, label: c.name }]} eyebrow={c.kind === "symptom" ? "Symptom guide" : "Condition guide"} title={c.name} lead={c.summary} />

      <div className="container-x grid gap-12 py-16 md:py-20 lg:grid-cols-12">
        <aside className="lg:col-span-4 lg:order-2">
          <div className="space-y-5 lg:sticky lg:top-28">
            <nav aria-label="On this page" className="rounded-2xl border border-line bg-white p-6">
              <p className="eyebrow">On this page</p>
              <ul className="mt-4 space-y-1">
                {[{ id: "what", title: `What is ${inline(c.name)}?` }, ...sections].map((s) => (
                  <li key={s.id}><a href={`#${s.id}`} className="block rounded-lg px-3 py-2 text-sm text-ink/80 transition-colors hover:bg-sage-50 hover:text-teal">{s.title}</a></li>
                ))}
              </ul>
            </nav>
            <div className="rounded-2xl bg-navy p-6 text-white">
              <CalendarCheck className="size-6 text-teal-200" aria-hidden="true" />
              <p className="mt-4 font-display text-lg font-bold">Concerned about {inline(c.name)}?</p>
              <p className="mt-2 text-sm text-white/70">A specialist assessment finds the cause and the right treatment.</p>
              <Link href="/book" className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-teal px-5 text-sm font-semibold text-white hover:bg-teal-700">
                Book a consultation <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>

        <article className="lg:col-span-8 lg:order-1">
          <Reveal>
            <section id="what" className="scroll-mt-28">
              <h2 className="text-[1.75rem] font-extrabold">What is {inline(c.name)}?</h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">{c.what}</p>
            </section>
          </Reveal>

          {c.urgent && (
            <Reveal className="mt-8">
              <p className="flex gap-3 rounded-xl border border-alert/15 bg-alert-50 p-5 text-[0.95rem] leading-relaxed text-ink">
                <CircleAlert className="mt-0.5 size-5 shrink-0 text-alert" aria-hidden="true" />
                <span><strong className="font-semibold text-alert">Seek urgent care: </strong>{c.urgent}</span>
              </p>
            </Reveal>
          )}

          <div className="mt-6">
            {sections.map((s) => (
              <Reveal key={s.id}>
                <section id={s.id} className="scroll-mt-28 border-t border-line py-10">
                  <h2 className="flex items-center gap-3 text-xl font-bold">
                    <span className="grid size-10 place-items-center rounded-xl bg-sage-50 text-teal"><s.icon className="size-5" aria-hidden="true" /></span>
                    {s.title}
                  </h2>
                  <ul className="prose-care mt-2">
                    {s.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </section>
              </Reveal>
            ))}
          </div>

          <p className="mt-2 rounded-xl bg-sage-50 p-5 text-sm leading-relaxed text-ink/75">
            This page is general information to help you understand {inline(c.name)}. It is not a diagnosis or a substitute for a consultation; the right
            treatment depends on an individual assessment.
          </p>
          <div className="mt-8"><Emergency compact /></div>

          {related.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl font-bold">Related {c.kind === "symptom" ? "symptoms" : "conditions"}</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-3">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/conditions/${r.slug}`} className="group flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-white p-4 font-semibold text-navy hover:border-teal/40 hover:text-teal">
                      {r.name} <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </article>
      </div>
      <CtaBand />
    </>
  );
}
