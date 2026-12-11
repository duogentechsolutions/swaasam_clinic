import { Siren } from "lucide-react";

export function Emergency({ compact = false }: { compact?: boolean }) {
  return (
    <aside role="note" className={`flex gap-4 rounded-2xl border border-alert/15 bg-alert-50 ${compact ? "p-5" : "p-6 md:p-7"}`}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-alert/10 text-alert">
        <Siren className="size-5" aria-hidden="true" />
      </span>
      <div>
        <p className="font-display font-bold text-alert">In a medical emergency</p>
        <p className="mt-1 text-sm leading-relaxed text-ink/80">
          Severe breathlessness, chest pain, coughing up blood, blue lips or confusion need immediate care. Call{" "}
          <a href="tel:112" className="font-semibold text-alert underline underline-offset-2">112</a> or{" "}
          <a href="tel:108" className="font-semibold text-alert underline underline-offset-2">108</a>, or go to the nearest emergency department.
          Do not wait for an appointment or use online booking.
        </p>
      </div>
    </aside>
  );
}
