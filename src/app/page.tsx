import { articles } from "@/content/articles";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { DoctorIntro } from "@/components/home/DoctorIntro";
import { SpecialitiesGrid } from "@/components/home/SpecialitiesGrid";
import { ConditionsBand } from "@/components/home/ConditionsBand";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ServicesTabs } from "@/components/home/ServicesTabs";
import { Journey } from "@/components/home/Journey";
import { Voices } from "@/components/home/Voices";
import { CtaBand } from "@/components/layout/CtaBand";
import { ClinicGallery } from "@/components/ui/ClinicGallery";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <DoctorIntro />
      <SpecialitiesGrid />
      <ConditionsBand />
      <WhyChoose />

      <section className="section-y border-y border-line bg-sage-50/60" aria-labelledby="svc-title">
        <div className="container-x">
          <SectionHeader
            id="svc-title" eyebrow="Diagnostics & treatment" title="Tests, procedures and recovery, all in one place."
            lead="Most investigations are done on-site, often on the day of your consultation, so a diagnosis doesn't wait on referrals."
          />
          <ServicesTabs />
        </div>
      </section>

      <section className="section-y" aria-labelledby="journey-title">
        <div className="container-x">
          <SectionHeader id="journey-title" eyebrow="Your care journey" title="A simple path from first visit to better breathing." />
          <Journey />
        </div>
      </section>

      <section className="section-y pt-0" aria-labelledby="clinic-title">
        <div className="container-x">
          <SectionHeader
            id="clinic-title" eyebrow="Our clinic" title="Visit us in Gugai, Salem."
            lead="On Trichy Main Road, open for consultations Monday to Saturday, 3 pm to 8 pm."
            action={<Button href="/contact" variant="secondary" arrow>Contact & directions</Button>}
          />
          <ClinicGallery />
        </div>
      </section>

      <Voices />

      <section className="section-y" aria-labelledby="res-title">
        <div className="container-x">
          <SectionHeader
            id="res-title" eyebrow="Patient resources" title="Understand your lungs."
            lead="Clear, practical guides on common breathing conditions and tests."
            action={<Button href="/resources" variant="secondary" arrow>View all articles</Button>}
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <Reveal as="li" key={a.slug} delay={i * 0.08}><ArticleCard a={a} /></Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
