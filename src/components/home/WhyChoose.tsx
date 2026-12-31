import { reasons } from "@/content/care";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChoose() {
  return (
    <section className="section-y pt-0" aria-labelledby="why-title">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Why patients choose us</p>
            <h2 id="why-title" className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.08]">Care that is specialised, measured and personal.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Good respiratory care depends on accurate measurement, experienced hands and time to listen. These are the principles every visit is built on.
            </p>
          </div>
        </Reveal>
        <ul className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:col-span-8">
          {reasons.map((r, i) => (
            <Reveal as="li" key={r.title} delay={(i % 2) * 0.08} className="group border-t border-line py-8">
              <div className="flex items-start gap-5">
                <span className="font-display text-sm font-bold text-teal/70 tabular-nums">0{i + 1}</span>
                <div>
                  <span className="grid size-11 place-items-center rounded-xl border border-line text-teal transition-colors duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                    <Icon name={r.icon} size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{r.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{r.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
