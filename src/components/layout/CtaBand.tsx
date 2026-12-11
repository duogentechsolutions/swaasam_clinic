import { MapPin, Phone } from "lucide-react";
import { site } from "@/content/site";
import { contact, telHref } from "@/lib/contact";
import { LungArt } from "@/components/art/LungArt";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand({ title = "Your breathing deserves expert care." }: { title?: string }) {
  return (
    <section className="container-x pb-20 md:pb-28" aria-labelledby="cta-title">
      <Reveal className="relative isolate overflow-hidden rounded-3xl bg-navy px-6 py-14 text-white sm:px-12 md:py-20 lg:px-16">
        <div className="hairline-grid absolute inset-0 -z-10" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_80%_at_90%_50%,rgb(22_125_131/0.55),transparent_70%)]" />
        <LungArt id="cta" rings={false} className="pointer-events-none absolute -right-10 top-1/2 -z-10 hidden h-[140%] -translate-y-1/2 opacity-60 lg:block" />

        <div className="max-w-2xl">
          <p className="eyebrow !text-teal-200">Take the first step</p>
          <h2 id="cta-title" className="mt-4 text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.06] !text-white">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-white/75">
            Consult {site.doctor.name} for a careful, unhurried assessment, with the tests you need in the same place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href="/book" variant="light" arrow>Book an Appointment</Button>
            {contact.phoneDisplay && (
              <Button href={telHref ?? "/contact"} variant="outlineLight" icon={<Phone className="size-4" aria-hidden="true" />}>
                Call {contact.phoneDisplay.value}
              </Button>
            )}
          </div>
          <p className="mt-8 flex items-start gap-2 text-sm text-white/65">
            <MapPin className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
            <span>
              {contact.address ? <>{contact.address.value}{contact.address.placeholder && <PlaceholderTag dark />} · </> : null}
              <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-teal-200 underline-offset-4 hover:underline">
                Open in Google Maps
              </a>
            </span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
