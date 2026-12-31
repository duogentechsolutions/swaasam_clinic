import { CalendarCheck, MapPin, MessageCircle, Phone, PhoneCall } from "lucide-react";
import { site } from "@/content/site";
import { SHOW_PLACEHOLDERS, bookingConfigured, contact, telHref, waHref } from "@/lib/contact";
import { inCity, pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { Emergency } from "@/components/ui/Emergency";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = pageMeta({
  title: `Book an Appointment with ${site.doctor.name}${inCity}`,
  description: `Request a consultation with pulmonologist ${site.doctor.name}. Choose a preferred date and time and the clinic will contact you to confirm.`,
  path: "/book",
});

const next = [
  { icon: CalendarCheck, t: "Send your request", b: "Choose a preferred date and time. It takes under a minute." },
  { icon: PhoneCall, t: "The clinic calls you", b: "Your slot is confirmed based on availability. It is not booked until then." },
  { icon: MapPin, t: "Visit the clinic", b: "Bring previous reports, scans and a list of your medicines." },
];

/** Steps shown while appointments are arranged by phone, without the form. */
const nextByPhone = [
  { icon: Phone, t: "Call the clinic", b: "Tell us your concern and when you would like to come in." },
  { icon: CalendarCheck, t: "Agree a time", b: "The clinic confirms your slot based on availability." },
  next[2],
];

export default function Book() {
  const showForm = bookingConfigured || SHOW_PLACEHOLDERS;
  return (
    <>
      <PageHero crumbs={[{ href: "/book", label: "Book Appointment" }]} eyebrow="Appointments" title="Book an appointment" lead={`Request a consultation with ${site.doctor.name} for personalised respiratory care.`} />
      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            {showForm ? (
              <BookingForm />
            ) : (
              <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
                <h2 className="text-2xl font-extrabold">{telHref ? "Call to book your appointment" : "Online requests are coming soon"}</h2>
                <p className="mt-3 text-muted">{telHref ? "Appointments are arranged by phone. Call the clinic to choose a convenient time." : "Until then, please contact the clinic directly to arrange your consultation."}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {telHref && (
                    <a href={telHref} className="inline-flex h-12 items-center gap-2 rounded-full bg-teal px-6 font-semibold text-white">
                      <Phone className="size-4" aria-hidden="true" /> Call {contact.phoneDisplay?.value}
                    </a>
                  )}
                  <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center gap-2 rounded-full px-6 font-semibold ${telHref ? "border border-line text-navy" : "bg-teal text-white"}`}>
                    <MapPin className="size-4" aria-hidden="true" /> Find the clinic
                  </a>
                </div>
                {contact.hours && <p className="mt-5 text-sm text-muted">Consulting hours: {contact.hours.value.map((h) => `${h.days}, ${h.time}`).join("; ")}</p>}
              </div>
            )}
          </Reveal>

          <aside className="space-y-6 lg:col-span-5">
            <Reveal delay={0.08} className="rounded-3xl bg-navy p-8 text-white">
              <h2 className="font-display text-xl font-bold !text-white">What happens next</h2>
              <ol className="mt-6 space-y-6">
                {(showForm ? next : nextByPhone).map((n, i) => (
                  <li key={n.t} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-teal-200"><n.icon className="size-5" aria-hidden="true" /></span>
                    <div>
                      <p className="font-semibold">{i + 1}. {n.t}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/70">{n.b}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            {(contact.phoneDisplay || contact.whatsapp) && (
              <Reveal delay={0.12} className="rounded-3xl border border-line bg-white p-8">
                <h2 className="font-display text-lg font-bold">Prefer to talk?</h2>
                <ul className="mt-5 space-y-4">
                  {contact.phoneDisplay && (
                    <li><a href={telHref} className="flex items-center gap-3 font-semibold text-navy hover:text-teal">
                      <span className="grid size-10 place-items-center rounded-full bg-sage-50 text-teal"><Phone className="size-4" aria-hidden="true" /></span>
                      {contact.phoneDisplay.value}{contact.phoneDisplay.placeholder && <PlaceholderTag />}</a></li>
                  )}
                  {contact.whatsapp && (
                    <li><a href={waHref() ?? "#"} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold text-navy hover:text-teal">
                      <span className="grid size-10 place-items-center rounded-full bg-[#1f9d55]/10 text-[#1f9d55]"><MessageCircle className="size-4" aria-hidden="true" /></span>
                      WhatsApp enquiry{contact.whatsapp.placeholder && <PlaceholderTag />}</a></li>
                  )}
                </ul>
              </Reveal>
            )}

            <Reveal delay={0.16}><Emergency compact /></Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
