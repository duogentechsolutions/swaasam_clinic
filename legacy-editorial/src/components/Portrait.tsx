import Image from "next/image";
import { site } from "@/content/site";
import Words from "./Words";

/** Only renders once a portrait is configured in src/content/site.ts. */
export default function Portrait() {
  const p = site.portrait;
  if (!p) return null;
  return (
    <section className="portrait" data-theme="light" aria-label={`Portrait of ${site.doctor.name}`}>
      <div className="wrap portrait-grid">
        <figure className="portrait-frame" data-reveal>
          <Image src={p.src} width={p.width} height={p.height} alt={p.alt} sizes="(max-width: 760px) 100vw, 42vw" />
        </figure>
        <div className="portrait-copy">
          <p className="label">( The doctor )</p>
          <Words as="h2" className="h2" text={`${site.doctor.name}, *${site.doctor.title.toLowerCase()}.*`} />
          <p className="portrait-meta">{site.doctor.qualifications} · Reg. No. {site.doctor.registration}</p>
        </div>
      </div>
    </section>
  );
}
