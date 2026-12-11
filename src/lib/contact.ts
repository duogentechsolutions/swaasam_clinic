import { site } from "@/content/site";

/** Placeholders show only in development, never in a production build. */
export const SHOW_PLACEHOLDERS = process.env.NODE_ENV !== "production";

export type Field<T> = { value: T; placeholder: boolean } | null;

function field<T>(real: T, ph: T, empty: (v: T) => boolean): Field<T> {
  if (!empty(real)) return { value: real, placeholder: false };
  return SHOW_PLACEHOLDERS ? { value: ph, placeholder: true } : null;
}
const noStr = (v: string) => !v.trim();
const c = site.contact;
const p = site.placeholders;

export const contact = {
  phone: field(c.phone, p.phone, noStr),
  phoneDisplay: field(c.phoneDisplay || c.phone, p.phoneDisplay, noStr),
  whatsapp: field(c.whatsapp, p.whatsapp, noStr),
  email: field(c.email, p.email, noStr),
  address: field(c.address, p.address, noStr),
  hours: field<readonly { days: string; time: string }[]>(c.hours, p.hours, (v) => v.length === 0),
  mapsUrl: c.mapsUrl,
  mapEmbedQuery: c.mapEmbedQuery,
};

/** Real hrefs only. A placeholder number never becomes a working link. */
export const telHref = contact.phone && !contact.phone.placeholder ? `tel:+${contact.phone.value}` : undefined;
export const mailHref = contact.email && !contact.email.placeholder ? `mailto:${contact.email.value}` : undefined;
export const waHref = (text = `Hello, I would like to enquire about an appointment with ${site.doctor.name}.`) =>
  contact.whatsapp && !contact.whatsapp.placeholder
    ? `https://wa.me/${contact.whatsapp.value}?text=${encodeURIComponent(text)}`
    : undefined;

export const hasWhatsApp = !!contact.whatsapp;
export const hasPhone = !!contact.phone;

/** True when an appointment request can actually reach the clinic. */
export const bookingConfigured = !!site.booking.endpoint || !!waHref();
