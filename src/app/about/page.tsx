import Link from "next/link";
import { Award, BadgeCheck, GraduationCap, Hospital, Users } from "lucide-react";
import { profileExtras, qualifications, site, stats } from "@/content/site";
import { specialities } from "@/content/care";
import { pageMeta } from "@/lib/seo";
import { SHOW_PLACEHOLDERS } from "@/lib/contact";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { Portrait } from "@/components/art/Portrait";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { PlaceholderTag } from "@/components/ui/Placeholder";

const d = site.doctor;

export const metadata = pageMeta({
  title: `About ${d.name}, Interventional Pulmonologist`,
  description: `${d.name} (${d.qualifications}) is a fellowship-trained interventional pulmonologist and sleep medicine specialist with ${d.years} years of experience, 3000+ bronchoscopies and 750+ thoracoscopies.`,
  path: "/about",
});

const approach = [
  { t: "Listen first", b: "Every consultation starts with your story: symptoms, work, home and what matters most to you." },
  { t: "Measure, don't guess", b: "Decisions rest on lung function, imaging and tests, so the diagnosis is accurate from the start." },
  { t: "Explain everything", b: "You leave understanding your condition, your options and why a plan was chosen." },
  { t: "Follow through", b: "Care continues after the first visit, with reviews to make sure treatment is working." },
];

export default function About() {
  const extras = [
    { key: "affiliations", title: "Hospital affiliations", icon: Hospital, items: profileExtras.affiliations },
    { key: "memberships", title: "Professional memberships", icon: Users, items: profileExtras.memberships },
    { key: "achievements", title: "Certifications & achievements", icon: Award, items: profileExtras.achievements },
  ].filter((x) => x.items.length > 0 || SHOW_PLACEHOLDERS);

  return (
    <>
      <PageHero crumbs={[{ href: "/about", label: "About" }]} eyebrow="Meet the specialist" title={`About ${d.name}`} lead={`${d.designation} · ${d.qualifications}`} />

      <section className="section-y">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Portrait id="about" priority className="aspect-[4/4.8] w-full shadow-lift" />
              <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
                {stats.map((s) => (
                  <div key={s.label} className="bg-white p-5">
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <Counter value={s.value} className="font-display text-2xl font-extrabold text-navy" />
                      <span className="mt-1 block text-xs text-muted">{s.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow">Profile</p>
              <h2 className="mt-4 text-[clamp(2rem,3.6vw,2.75rem)] font-extrabold leading-[1.1]">
                Advanced procedures and everyday lung care, from one specialist.
              </h2>
              <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
                <p>
                  {d.name} is a consultant pulmonologist with {d.years} years of experience in respiratory medicine. After postgraduate training
                  in pulmonology (MD and DNB), {d.firstName} completed fellowships in interventional pulmonology and in sleep medicine.
                </p>
                <p>
                  That training spans the full range of lung care: diagnosing and managing asthma, COPD, infections and interstitial lung
                  disease; performing more than 3,000 bronchoscopies and 750 thoracoscopies; treating sleep-related breathing disorders; and
                  caring for patients in respiratory failure.
                </p>
                <p>
                  At {site.clinic}, that experience is matched with diagnostics under one roof: PFT, FeNO, DLCO, sleep studies, laboratory and
                  imaging, so patients get answers sooner and treatment starts with certainty.
                </p>
              </div>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="flex items-center gap-3 text-2xl font-bold"><GraduationCap className="size-6 text-teal" aria-hidden="true" /> Qualifications &amp; training</h2>
              <ol className="mt-6 border-l border-line">
                {qualifications.map((q) => (
                  <li key={q.title} className="relative pb-7 pl-8 last:pb-0">
                    <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-teal ring-4 ring-canvas" />
                    <p className="font-display font-bold text-navy">{q.title}</p>
                    <p className="mt-1 text-muted">{q.detail}</p>
                  </li>
                ))}
                {profileExtras.education.map((e) => (
                  <li key={e.degree} className="relative pb-7 pl-8 last:pb-0">
                    <span className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-teal ring-4 ring-canvas" />
                    <p className="font-display font-bold text-navy">{e.degree}</p>
                    <p className="mt-1 text-muted">{e.institution}{e.year ? ` · ${e.year}` : ""}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-8 inline-flex items-center gap-2 rounded-full bg-sage-50 px-4 py-2 text-sm font-medium text-navy">
                <BadgeCheck className="size-4 text-teal" aria-hidden="true" /> Medical Registration No. {d.registration}
              </p>
            </Reveal>

            <Reveal className="mt-14">
              <h2 className="text-2xl font-bold">Areas of clinical interest</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {specialities.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/specialities#${s.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm font-medium text-navy transition-colors hover:border-teal hover:text-teal">
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>

            {extras.length > 0 && (
              <div className="mt-14 grid gap-5 sm:grid-cols-3">
                {extras.map((x) => (
                  <Reveal key={x.key} className="rounded-2xl border border-line bg-white p-6">
                    <x.icon className="size-6 text-teal" aria-hidden="true" />
                    <h2 className="mt-4 font-display text-base font-bold">{x.title}</h2>
                    {x.items.length ? (
                      <ul className="mt-3 space-y-2 text-sm text-muted">{x.items.map((i) => <li key={i}>{i}</li>)}</ul>
                    ) : (
                      <p className="mt-3 text-sm text-muted">Add in <code className="text-xs">profileExtras</code><PlaceholderTag /></p>
                    )}
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section-y border-t border-line bg-white" aria-labelledby="approach-title">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Approach to care</p>
            <h2 id="approach-title" className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08]">Unhurried, evidence-led, personal.</h2>
          </Reveal>
          <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.t} delay={i * 0.07} className="rounded-2xl border border-line bg-canvas p-7">
                <span className="font-display text-4xl font-extrabold text-teal/25">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold">{a.t}</h3>
                <p className="mt-2 leading-relaxed text-muted">{a.b}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <div className="pt-20 md:pt-28"><CtaBand /></div>
    </>
  );
}
