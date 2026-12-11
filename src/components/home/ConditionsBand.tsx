import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { conditions } from "@/content/conditions";
import { LungArt } from "@/components/art/LungArt";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

const featured = ["persistent-cough", "breathlessness", "wheezing", "chest-tightness", "sleep-apnoea", "recurrent-infections", "asthma", "copd"];

export function ConditionsBand() {
  const list = featured.map((s) => conditions.find((c) => c.slug === s)!).filter(Boolean);
  return (
    <section className="section-y" aria-labelledby="cond-title">
      <div className="container-x">
        <Reveal className="relative isolate grid overflow-hidden rounded-3xl bg-navy text-white lg:grid-cols-12">
          <div className="hairline-grid absolute inset-0 -z-10" />
          <div className="relative min-h-64 lg:col-span-4">
            <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_50%_50%,rgb(22_125_131/0.5),transparent)]" />
            <LungArt id="cond" rings={false} className="absolute inset-0 m-auto h-[90%] w-[90%]" />
          </div>
          <div className="p-8 sm:p-12 lg:col-span-8 lg:p-14">
            <p className="eyebrow !text-teal-200">Common concerns</p>
            <h2 id="cond-title" className="mt-4 text-[clamp(2rem,4vw,2.9rem)] font-extrabold leading-[1.08] !text-white">
              Breathing problems? <span className="text-teal-200">We can help.</span>
            </h2>
            <p className="mt-4 max-w-xl text-white/70">
              Most breathing symptoms have a clear, treatable cause. Read about what they mean, how they are diagnosed and when to see a specialist.
            </p>
            <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
              {list.map((c) => (
                <li key={c.slug}>
                  <Link href={`/conditions/${c.slug}`} className="group flex items-center gap-3 border-b border-white/10 py-3.5 text-[0.95rem] text-white/85 transition-colors hover:text-white">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-teal text-white"><Check className="size-3" strokeWidth={3} aria-hidden="true" /></span>
                    <span className="flex-1">{c.name}</span>
                    <ArrowRight className="size-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <Button href="/conditions" variant="light" arrow>All conditions we treat</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
