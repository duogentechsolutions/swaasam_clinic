"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Children, cloneElement, isValidElement, useId, useRef, useState } from "react";
import { CalendarDays, Check, LoaderCircle, Lock, MessageCircle, RotateCcw, TriangleAlert } from "lucide-react";
import { site } from "@/content/site";
import { SHOW_PLACEHOLDERS, waHref } from "@/lib/contact";

type Data = { name: string; phone: string; email: string; date: string; slot: string; type: string; reason: string; consent: boolean };
type Errors = Partial<Record<keyof Data, string>>;
type Status = "idle" | "sending" | "sent" | "whatsapp" | "demo" | "error";

const slots = ["Morning", "Afternoon", "Evening"];
const types = ["First consultation", "Follow-up visit", "Second opinion", "Procedure enquiry (bronchoscopy / thoracoscopy)", "Sleep study enquiry", "Lung function test (PFT / FeNO / DLCO)"];

const today = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

function validate(d: Data): Errors {
  const e: Errors = {};
  if (d.name.trim().length < 2) e.name = "Please enter the patient's full name.";
  const digits = d.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 12) e.phone = "Please enter a valid 10-digit mobile number.";
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Please check the email address.";
  if (!d.date) e.date = "Please choose a preferred date.";
  else if (d.date < today()) e.date = "Please choose today or a later date.";
  if (!d.slot) e.slot = "Please choose a preferred time.";
  if (!d.consent) e.consent = "Please agree so the clinic can contact you.";
  return e;
}

export function BookingForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [data, setData] = useState<Data>({ name: "", phone: "", email: "", date: "", slot: "", type: types[0], reason: "", consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Data, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = <K extends keyof Data>(k: K, v: Data[K]) => {
    const next = { ...data, [k]: v };
    setData(next);
    if (touched[k]) setErrors((e) => ({ ...e, [k]: validate(next)[k] }));
  };
  const blur = (k: keyof Data) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: validate(data)[k] }));
  };

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate(data);
    setErrors(e);
    setTouched({ name: true, phone: true, email: true, date: true, slot: true, consent: true });
    const first = Object.keys(e)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const message =
      `Appointment request for ${site.doctor.name}\n` +
      `Name: ${data.name}\nPhone: ${data.phone}${data.email ? `\nEmail: ${data.email}` : ""}\n` +
      `Preferred: ${data.date}, ${data.slot}\nType: ${data.type}${data.reason ? `\nReason: ${data.reason}` : ""}`;
    try {
      if (site.booking.endpoint) {
        const r = await fetch(site.booking.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, consent: undefined, clinic: site.clinic, message }),
        });
        if (!r.ok) throw new Error(String(r.status));
        setStatus("sent");
      } else if (waHref()) {
        window.open(waHref(message), "_blank", "noopener,noreferrer");
        setStatus("whatsapp");
      } else if (SHOW_PLACEHOLDERS) {
        await new Promise((r) => setTimeout(r, 1100));
        setStatus("demo");
      } else {
        throw new Error("not-configured");
      }
    } catch {
      setStatus("error");
    }
  }

  const reset = () => {
    setData({ name: "", phone: "", email: "", date: "", slot: "", type: types[0], reason: "", consent: false });
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const done = status === "sent" || status === "whatsapp" || status === "demo";

  return (
    <div className="relative rounded-3xl border border-line bg-white p-6 shadow-card sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }} className="py-6 text-center" role="status">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }} className="mx-auto grid size-16 place-items-center rounded-full bg-teal text-white">
              {status === "whatsapp" ? <MessageCircle className="size-7" aria-hidden="true" /> : <Check className="size-8" strokeWidth={2.5} aria-hidden="true" />}
            </motion.span>
            <h2 className="mt-6 text-2xl font-extrabold">
              {status === "whatsapp" ? "Almost done: send it on WhatsApp" : "Request received"}
            </h2>
            <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">
              {status === "whatsapp"
                ? "WhatsApp has opened with your request filled in. Press send to share it with the clinic."
                : "Thank you. Your appointment is not confirmed yet: the clinic will contact you to confirm a time based on availability."}
            </p>
            <dl className="mx-auto mt-8 grid max-w-md gap-px overflow-hidden rounded-2xl border border-line bg-line text-left text-sm">
              {[["Patient", data.name], ["Phone", data.phone], ["Preferred", `${new Date(`${data.date}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" })} · ${data.slot}`], ["Visit", data.type]].map(([k, v]) => (
                <div key={k} className="flex gap-4 bg-canvas px-5 py-3"><dt className="w-20 shrink-0 text-muted">{k}</dt><dd className="font-medium text-navy">{v}</dd></div>
              ))}
            </dl>
            {status === "demo" && (
              <p className="mx-auto mt-6 max-w-md rounded-xl border border-dashed border-amber/50 bg-amber-50 p-3 text-xs text-amber">
                Demo mode: nothing was sent. Set <code>booking.endpoint</code> or a WhatsApp number in <code>src/content/site.ts</code>.
              </p>
            )}
            <button type="button" onClick={reset} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:text-teal-700">
              <RotateCcw className="size-4" aria-hidden="true" /> Make another request
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" ref={formRef} onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -10 }} className="grid gap-6 sm:grid-cols-2" aria-describedby={`${uid}-req`}>
            <p id={`${uid}-req`} className="text-sm text-muted sm:col-span-2">Fields marked <span className="text-alert">*</span> are required.</p>

            <Field id={`${uid}-name`} label="Full name" required error={errors.name} className="sm:col-span-2">
              <input name="name" autoComplete="name" value={data.name} onChange={(e) => set("name", e.target.value)} onBlur={() => blur("name")} placeholder="Patient's full name" />
            </Field>

            <Field id={`${uid}-phone`} label="Phone number" required error={errors.phone}>
              <div className="flex">
                <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-canvas px-3 text-sm text-muted">+91</span>
                <input name="phone" type="tel" inputMode="tel" autoComplete="tel-national" value={data.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => blur("phone")} placeholder="10-digit mobile" className="!rounded-l-none" />
              </div>
            </Field>

            <Field id={`${uid}-email`} label="Email" hint="Optional" error={errors.email}>
              <input name="email" type="email" autoComplete="email" value={data.email} onChange={(e) => set("email", e.target.value)} onBlur={() => blur("email")} placeholder="you@example.com" />
            </Field>

            <Field id={`${uid}-date`} label="Preferred date" required error={errors.date}>
              <div className="relative">
                <input name="date" type="date" min={today()} value={data.date} onChange={(e) => set("date", e.target.value)} onBlur={() => blur("date")} />
                <CalendarDays className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              </div>
            </Field>

            <fieldset className="grid gap-2" aria-describedby={errors.slot ? `${uid}-slot-err` : undefined}>
              <legend className="mb-2 text-sm font-semibold text-navy">Preferred time <span className="text-alert">*</span></legend>
              <div className="grid grid-cols-3 gap-2">
                {slots.map((s) => (
                  <label key={s} className={`flex h-12 cursor-pointer items-center justify-center rounded-xl border text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-teal ${data.slot === s ? "border-teal bg-teal text-white" : "border-line text-ink hover:border-teal/50"}`}>
                    <input type="radio" name="slot" value={s} checked={data.slot === s} onChange={() => { set("slot", s); setErrors((e) => ({ ...e, slot: undefined })); }} className="sr-only" />
                    {s}
                  </label>
                ))}
              </div>
              {errors.slot && <p id={`${uid}-slot-err`} className="text-sm text-alert">{errors.slot}</p>}
            </fieldset>

            <Field id={`${uid}-type`} label="Consultation type" className="sm:col-span-2">
              <select name="type" value={data.type} onChange={(e) => set("type", e.target.value)}>
                {types.map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>

            <Field id={`${uid}-reason`} label="Reason for consultation" hint="Optional" className="sm:col-span-2">
              <textarea name="reason" rows={4} value={data.reason} onChange={(e) => set("reason", e.target.value)} placeholder="Briefly describe your symptoms or concern" maxLength={600} />
            </Field>

            <div className="sm:col-span-2">
              <label className="flex cursor-pointer gap-3 text-sm leading-relaxed text-ink/80">
                <input
                  type="checkbox" name="consent" checked={data.consent}
                  onChange={(e) => { set("consent", e.target.checked); if (e.target.checked) setErrors((x) => ({ ...x, consent: undefined })); }}
                  aria-invalid={!!errors.consent} aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
                  className="mt-0.5 size-5 shrink-0 cursor-pointer accent-teal"
                />
                <span>
                  I agree to the clinic using these details to contact me about my appointment, as described in the{" "}
                  <Link href="/privacy" className="font-semibold text-teal underline-offset-2 hover:underline">privacy notice</Link>. <span className="text-alert">*</span>
                </span>
              </label>
              {errors.consent && <p id={`${uid}-consent-err`} className="mt-2 text-sm text-alert">{errors.consent}</p>}
            </div>

            {status === "error" && (
              <p role="alert" className="flex gap-3 rounded-xl border border-alert/20 bg-alert-50 p-4 text-sm text-ink sm:col-span-2">
                <TriangleAlert className="size-5 shrink-0 text-alert" aria-hidden="true" />
                We couldn&apos;t send your request just now. Please try again, or contact the clinic directly.
              </p>
            )}

            <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-muted"><Lock className="size-3.5" aria-hidden="true" /> Used only to arrange your appointment.</p>
              <button type="submit" disabled={status === "sending"} className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-teal px-8 font-semibold text-white shadow-[0_10px_24px_-12px_rgb(22_125_131/0.8)] transition-colors hover:bg-teal-700 disabled:cursor-wait disabled:opacity-80">
                {status === "sending" ? <><LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending…</> : <>Request appointment</>}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ id, label, required, hint, error, className = "", children }: {
  id: string; label: string; required?: boolean; hint?: string; error?: string; className?: string; children: React.ReactElement;
}) {
  return (
    <div className={`grid gap-2 ${className}`}>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm font-semibold text-navy">
        <span>{label} {required && <span className="text-alert">*</span>}</span>
        {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
      </label>
      <div
        className={`[&_input:not([type=radio]):not([type=checkbox])]:h-12 [&_input]:w-full [&_select]:h-12 [&_select]:w-full [&_textarea]:w-full [&_:is(input,select,textarea)]:rounded-xl [&_:is(input,select,textarea)]:border [&_:is(input,select,textarea)]:bg-white [&_:is(input,select,textarea)]:px-4 [&_textarea]:py-3 [&_:is(input,select,textarea)]:text-[0.95rem] [&_:is(input,select,textarea)]:text-navy [&_:is(input,select,textarea)]:transition-[border-color,box-shadow] [&_:is(input,select,textarea)]:outline-none [&_:is(input,select,textarea)]:placeholder:text-muted/70 [&_:is(input,select,textarea):focus]:border-teal [&_:is(input,select,textarea):focus]:ring-4 [&_:is(input,select,textarea):focus]:ring-teal/15 ${
          error ? "[&_:is(input,select,textarea)]:border-alert/60" : "[&_:is(input,select,textarea)]:border-line"
        }`}
      >
        <IdInjector id={id} error={error}>{children}</IdInjector>
      </div>
      {error && <p id={`${id}-err`} className="text-sm text-alert">{error}</p>}
    </div>
  );
}

/** Wires id / aria-invalid / aria-describedby onto the first form control in the field. */
function IdInjector({ id, error, children }: { id: string; error?: string; children: React.ReactElement }) {
  const aria = { id, "aria-invalid": !!error, "aria-describedby": error ? `${id}-err` : undefined };
  const inject = (el: React.ReactNode): React.ReactNode => {
    if (!isValidElement(el)) return el;
    const t = el.type;
    if (t === "input" || t === "select" || t === "textarea") return cloneElement(el as React.ReactElement<Record<string, unknown>>, aria);
    const props = el.props as { children?: React.ReactNode };
    if (props.children) return cloneElement(el as React.ReactElement<{ children?: React.ReactNode }>, {}, Children.map(props.children, inject));
    return el;
  };
  return <>{inject(children)}</>;
}
