import Image from "next/image";
import { site } from "@/content/site";
import { LungArt } from "./LungArt";

/**
 * The doctor's portrait when one is supplied; until then, an anatomical
 * composition with a name plate. Never a stock photo.
 */
export function Portrait({ className = "", priority = false, id = "portrait" }: { className?: string; priority?: boolean; id?: string }) {
  const p = site.portrait;
  return (
    <div className={`relative overflow-hidden rounded-2xl ${p ? "bg-white bg-gradient-to-b from-white to-teal-200/60" : "bg-navy"} ${className}`}>
      {p ? (
        <Image
          src={p.src} width={p.width} height={p.height} priority={priority}
          alt={`${site.doctor.name}, ${site.doctor.designation}`}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="h-full w-full object-cover object-top mix-blend-multiply"
        />
      ) : (
        <>
          <div className="hairline-grid absolute inset-0" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_60%_35%,rgb(63_163_163/0.25),transparent)]" />
          <LungArt id={id} className="absolute inset-x-[8%] top-[6%] h-[80%] w-[84%]" />
          <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-navy-950/60 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-5">
            <p className="font-display text-lg font-bold text-white">{site.doctor.name}</p>
            <p className="mt-0.5 text-sm text-teal-200">{site.doctor.qualifications}</p>
          </div>
        </>
      )}
    </div>
  );
}
