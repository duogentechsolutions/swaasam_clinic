import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { nav, site } from "@/content/site";
import { specialities } from "@/content/care";
import { contact, mailHref, telHref } from "@/lib/contact";
import { PlaceholderTag } from "@/components/ui/Placeholder";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 pb-28 text-white/70 md:pb-0">
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.4fr] lg:py-20">
        <div>
          <Logo dark />
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            Specialist care for the lungs and breathing: interventional pulmonology, sleep medicine and critical care, with diagnostics under one roof.
          </p>
          <p className="mt-6 text-xs text-white/50">
            {site.doctor.qualifications} · Reg. No. {site.doctor.registration}
          </p>
        </div>

        <FooterCol title="Explore">
          {[...nav.slice(1), { href: "/book", label: "Book Appointment" }].map((n) => (
            <li key={n.href}><Link className="hover:text-white" href={n.href}>{n.label}</Link></li>
          ))}
        </FooterCol>

        <FooterCol title="Specialities">
          {specialities.slice(0, 6).map((s) => (
            <li key={s.slug}><Link className="hover:text-white" href={`/specialities#${s.slug}`}>{s.title}</Link></li>
          ))}
        </FooterCol>

        <FooterCol title="Visit">
          {contact.address && (
            <li className="flex gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
              <span>{contact.address.value}{contact.address.placeholder && <PlaceholderTag dark />}</span></li>
          )}
          {contact.phoneDisplay && (
            <li className="flex gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
              <a href={telHref} className="hover:text-white">{contact.phoneDisplay.value}</a>{contact.phoneDisplay.placeholder && <PlaceholderTag dark />}</li>
          )}
          {contact.email && (
            <li className="flex gap-3"><Mail className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
              <a href={mailHref} className="hover:text-white">{contact.email.value}</a>{contact.email.placeholder && <PlaceholderTag dark />}</li>
          )}
          {contact.hours && (
            <li className="flex gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-teal-200" aria-hidden="true" />
              <span>{contact.hours.value.map((h) => <span key={h.days} className="block">{h.days}: {h.time}</span>)}{contact.hours.placeholder && <PlaceholderTag dark />}</span></li>
          )}
          <li>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-teal-200 hover:text-white">Get directions ↗</a>
          </li>
        </FooterCol>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.clinic}. Information on this website is general education, not a substitute for medical advice.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 md:shrink-0">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <span>In an emergency, call <strong className="text-white">112</strong> / <strong className="text-white">108</strong></span>
            <a href="https://duogen.in" target="_blank" rel="noopener" className="inline-flex items-center gap-2 hover:text-white">
              <Image src="/duogen.png" alt="" width={28} height={28} className="size-7 rounded-md" />
              <span>Powered by <strong className="font-semibold text-white">DuoGen</strong></span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="!font-sans text-xs font-semibold uppercase tracking-[0.18em] !text-white">{title}</h2>
      <ul className="mt-6 space-y-3 text-sm">{children}</ul>
    </div>
  );
}
