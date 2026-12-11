import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/content/site";
import { LungArt } from "@/components/art/LungArt";
import { JsonLd } from "@/components/ui/JsonLd";
import { Reveal } from "@/components/ui/Reveal";

type Crumb = { href: string; label: string };

export function PageHero({
  crumbs, title, lead, eyebrow, children,
}: { crumbs: Crumb[]; title: React.ReactNode; lead?: string; eyebrow?: string; children?: React.ReactNode }) {
  const all = [{ href: "/", label: "Home" }, ...crumbs];
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: new URL(c.href, site.url).toString() })),
        }}
      />
      <div className="hairline-grid absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_90%_at_85%_40%,rgb(22_125_131/0.45),transparent_70%)]" />
      <LungArt id="pagehero" rings={false} className="pointer-events-none absolute -right-16 top-1/2 -z-10 hidden h-[135%] -translate-y-1/2 opacity-70 md:block lg:right-[4%]" />

      <div className="container-x py-14 md:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-white/60">
            {all.map((c, i) => (
              <li key={c.href} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden="true" />}
                {i === all.length - 1 ? (
                  <span aria-current="page" className="text-white/90">{c.label}</span>
                ) : (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <Reveal className="mt-8 max-w-2xl">
          {eyebrow && <p className="eyebrow !text-teal-200">{eyebrow}</p>}
          <h1 className="mt-3 text-[clamp(2.25rem,5vw,3.75rem)] font-extrabold leading-[1.04] !text-white">{title}</h1>
          {lead && <p className="mt-5 text-lg leading-relaxed text-white/75">{lead}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
