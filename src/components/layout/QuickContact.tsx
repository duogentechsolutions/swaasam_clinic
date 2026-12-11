import Link from "next/link";
import { CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { contact, telHref, waHref } from "@/lib/contact";

/** Floating WhatsApp button (desktop) and a bottom action bar (mobile). */
export function QuickContact() {
  const wa = waHref();
  const waReady = !!contact.whatsapp;
  return (
    <>
      {waReady && (
        <a
          href={wa ?? "/contact"}
          {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 rounded-full bg-[#1f9d55] py-3 pl-3 pr-3 text-white shadow-[0_14px_34px_-10px_rgb(31_157_85/0.7)] transition-[padding] duration-500 ease-[var(--ease-soft)] hover:pr-5 md:flex"
          aria-label="Enquire on WhatsApp"
          title={contact.whatsapp?.placeholder ? "Placeholder: add the WhatsApp number in src/content/site.ts" : undefined}
        >
          <span className="relative grid size-8 place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/25 [animation-duration:2.4s]" />
            <MessageCircle className="relative size-5" aria-hidden="true" />
          </span>
          <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 ease-[var(--ease-soft)] group-hover:max-w-40">
            WhatsApp enquiry
          </span>
        </a>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
        <div className="flex gap-2">
          {contact.phone && (
            <a href={telHref ?? "/contact"} className="grid size-12 shrink-0 place-items-center rounded-full border border-line text-navy" aria-label="Call the clinic">
              <Phone className="size-5" aria-hidden="true" />
            </a>
          )}
          {waReady && (
            <a href={wa ?? "/contact"} {...(wa ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="grid size-12 shrink-0 place-items-center rounded-full bg-[#1f9d55] text-white" aria-label="Enquire on WhatsApp">
              <MessageCircle className="size-5" aria-hidden="true" />
            </a>
          )}
          <Link href="/book" className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-teal font-semibold text-white">
            <CalendarCheck className="size-4" aria-hidden="true" /> Book Appointment
          </Link>
        </div>
      </div>
    </>
  );
}
