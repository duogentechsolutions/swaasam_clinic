import Image from "next/image";
import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

/** Photos of the clinic: one large, four small. */
export function ClinicGallery() {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {site.gallery.map((g, i) => (
        <Reveal as="li" key={g.src} delay={i * 0.06} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
          <figure className="group relative aspect-[4/3] h-full w-full overflow-hidden rounded-2xl bg-navy">
            <Image
              src={g.src} alt={g.alt} fill
              sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/85 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-white">
              {g.caption}
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </ul>
  );
}
