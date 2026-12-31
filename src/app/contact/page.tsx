import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { site } from "@/content/site";
import { contact, mailHref, telHref, waHref } from "@/lib/contact";
import { inCity, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { LungArt } from "@/components/art/LungArt";
import { Button } from "@/components/ui/Button";
import { ClinicGallery } from "@/components/ui/ClinicGallery";
import { Emergency } from "@/components/ui/Emergency";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata = pageMeta({
  title: `Contact & Location: ${site.clinic}${inCity}`,
  description: `Contact ${site.clinic}: phone, address, consulting hours and directions to the clinic of pulmonologist ${site.doctor.name}.`,
  path: "/contact",
});

export default function Contact() {
  const cards = [
    contact.phoneDisplay && { icon: Phone, label: "Call us", value: contact.phoneDisplay.value, href: telHref, ph: contact.phoneDisplay.placeholder },
    contact.whatsapp && { icon: MessageCircle, label: "WhatsApp", value: "Send an enquiry", href: waHref(), ph: contact.whatsapp.placeholder, wa: true },
    contact.email && { icon: Mail, label: "Email", value: contact.email.value, href: mailHref, ph: contact.email.placeholder },
  ].filter(Boolean) as { icon: typeof Phone; label: string; value: string; href?: string; ph: boolean; wa?: boolean }[];

  const embed = site.contact.mapEmbedQuery ? `https://www.google.com/maps?q=${encodeURIComponent(site.contact.mapEmbedQuery)}&output=embed` : null;

  return (
    <>
      <PageHero crumbs={[{ href: "/contact", label: "Contact" }]} eyebrow="Get in touch" title="Contact & location" lead="Reach the clinic for appointments, enquiries or directions." />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06}>
                <a
                  href={c.href ?? "#"} {...(c.wa && c.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-disabled={!c.href || undefined}
                  className="group flex items-center gap-5 rounded-2xl border border-line bg-white p-6 transition-[box-shadow,border-color] duration-300 hover:border-teal/30 hover:shadow-card"
                >
                  <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${c.wa ? "bg-[#1f9d55]/10 text-[#1f9d55]" : "bg-sage-50 text-teal"}`}><c.icon className="size-5" aria-hidden="true" /></span>
                  <span className="flex-1">
                    <span className="block text-sm text-muted">{c.label}</span>
                    <span className="block font-display text-lg font-bold text-navy">{c.value}{c.ph && <PlaceholderTag />}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-teal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
              </Reveal>
            ))}

            {contact.hours && (
              <Reveal delay={0.2} className="rounded-2xl border border-line bg-white p-6">
                <p className="flex items-center gap-3 font-display text-lg font-bold text-navy">
                  <Clock className="size-5 text-teal" aria-hidden="true" /> Consulting hours{contact.hours.placeholder && <PlaceholderTag />}
                </p>
                <dl className="mt-4 divide-y divide-line">
                  {contact.hours.value.map((h) => (
                    <div key={h.days} className="flex justify-between gap-4 py-3 text-[0.95rem]"><dt className="text-muted">{h.days}</dt><dd className="text-right font-medium text-navy">{h.time}</dd></div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>

          <div className="space-y-6 lg:col-span-7">
            <Reveal className="overflow-hidden rounded-3xl border border-line bg-white">
              {embed ? (
                <iframe title={`Map showing ${site.clinic}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/10] w-full border-0" />
              ) : (
                <div className="relative isolate aspect-[16/10] overflow-hidden bg-navy">
                  <div className="hairline-grid absolute inset-0" />
                  <svg viewBox="0 0 800 500" className="absolute inset-0 h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
                    <g fill="none" stroke="#a6dad5" strokeOpacity="0.16" strokeWidth="10" strokeLinecap="round">
                      <path d="M-20 320C160 300 260 220 420 240S700 330 820 300" /><path d="M300 -20C320 120 380 220 420 240S470 420 440 520" /><path d="M-20 120C120 140 220 100 330 60" strokeWidth="6" /><path d="M560 -20C560 120 600 240 700 330" strokeWidth="6" />
                    </g>
                  </svg>
                  <LungArt id="map" rings={false} className="absolute -right-10 bottom-0 h-[85%] opacity-30" />
                  <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-full">
                    <span className="relative grid size-14 place-items-center rounded-full bg-teal text-white shadow-lift">
                      <span className="absolute inset-0 animate-ping rounded-full bg-teal/40 [animation-duration:2.6s]" />
                      <MapPin className="relative size-6" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="absolute inset-x-0 bottom-6 text-center font-display text-lg font-bold text-white">{site.clinic}</p>
                </div>
              )}
              <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
                <div className="flex gap-3">
                  <MapPin className="mt-1 size-5 shrink-0 text-teal" aria-hidden="true" />
                  <div>
                    <p className="font-display text-lg font-bold text-navy">{site.clinic}</p>
                    {contact.address && <p className="mt-1 text-muted">{contact.address.value}{contact.address.placeholder && <PlaceholderTag />}</p>}
                  </div>
                </div>
                <Button href={contact.mapsUrl} icon={<Navigation className="size-4" aria-hidden="true" />}>Get directions</Button>
              </div>
            </Reveal>
            <Reveal delay={0.1}><Emergency /></Reveal>
          </div>
        </div>
      </section>

      <section className="section-y pt-0" aria-labelledby="clinic-title">
        <div className="container-x">
          <SectionHeader id="clinic-title" eyebrow="Our clinic" title="What to look for when you arrive." />
          <ClinicGallery />
        </div>
      </section>
    </>
  );
}
