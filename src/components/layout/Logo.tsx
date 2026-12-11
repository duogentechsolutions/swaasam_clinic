import Link from "next/link";
import { site } from "@/content/site";
import { LungsIcon } from "@/components/ui/Icon";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${site.clinic}, home`}>
      <span className={`grid size-10 place-items-center rounded-xl transition-colors duration-300 ${dark ? "bg-white/10 text-teal-200" : "bg-navy text-teal-200 group-hover:bg-teal group-hover:text-white"}`}>
        <LungsIcon size={22} />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-[1.0625rem] font-extrabold tracking-tight ${dark ? "text-white" : "text-navy"}`}>{site.doctor.name}</span>
        <span className={`block text-[0.6875rem] font-medium tracking-wide ${dark ? "text-white/60" : "text-muted"}`}>
          {site.clinic} · {site.descriptor.split(" & ")[0]}
        </span>
      </span>
    </Link>
  );
}
