/** Small tag beside dev-only placeholder values. Never rendered in production builds. */
export function PlaceholderTag({ dark = false }: { dark?: boolean }) {
  return (
    <span
      title="Placeholder. Set the real value in src/content/site.ts; it is hidden in production until then."
      className={`ml-2 inline-flex translate-y-[-1px] items-center rounded border border-dashed px-1.5 py-px align-middle text-[0.625rem] font-semibold uppercase tracking-wider ${
        dark ? "border-amber-300/60 text-amber-200" : "border-amber/50 bg-amber-50 text-amber"
      }`}
    >
      Placeholder
    </span>
  );
}
