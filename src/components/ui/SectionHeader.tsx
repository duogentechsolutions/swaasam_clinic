import { Reveal } from "./Reveal";

export function SectionHeader({
  eyebrow, title, lead, action, dark = false, center = false, id,
}: {
  eyebrow: string; title: React.ReactNode; lead?: string; action?: React.ReactNode; dark?: boolean; center?: boolean; id?: string;
}) {
  return (
    <Reveal className={`mb-12 flex flex-col gap-6 md:mb-16 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        <p className={`eyebrow ${dark ? "!text-teal-200" : ""}`}>{eyebrow}</p>
        <h2 id={id} className={`mt-4 text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.08] ${dark ? "!text-white" : ""}`}>{title}</h2>
        {lead && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/70" : "text-muted"}`}>{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}
