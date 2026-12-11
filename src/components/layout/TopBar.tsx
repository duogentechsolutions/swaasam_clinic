import { Clock, MapPin, Phone } from "lucide-react";
import { contact, telHref } from "@/lib/contact";
import { PlaceholderTag } from "@/components/ui/Placeholder";

/** Thin contact strip above the header. Hidden when there is nothing to show. */
export function TopBar() {
  const hours = contact.hours;
  const phone = contact.phoneDisplay;
  if (!hours && !phone) return null;
  return (
    <div className="hidden bg-navy-950 text-[0.8125rem] text-white/70 md:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          {hours && (
            <span className="inline-flex items-center gap-2">
              <Clock className="size-3.5 text-teal-200" aria-hidden="true" />
              {hours.value[0].days}: {hours.value[0].time}
              {hours.placeholder && <PlaceholderTag dark />}
            </span>
          )}
          <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
            <MapPin className="size-3.5 text-teal-200" aria-hidden="true" /> Get directions
          </a>
        </div>
        {phone && (
          <a href={telHref} className="inline-flex items-center gap-2 font-medium text-white hover:text-teal-200">
            <Phone className="size-3.5 text-teal-200" aria-hidden="true" /> {phone.value}
            {phone.placeholder && <PlaceholderTag dark />}
          </a>
        )}
      </div>
    </div>
  );
}
