"use client";

import { useEffect, useRef } from "react";
import { onReady, prefersReducedMotion } from "@/lib/motion";
import { site } from "@/content/site";

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    el.textContent = "0";
    let raf = 0;
    let io: IntersectionObserver | null = null;
    const off = onReady(() => {
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io?.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const p = Math.min((now - start) / 2200, 1);
          el.textContent = Math.round(value * (1 - Math.pow(1 - p, 5))).toLocaleString("en-IN");
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      }, { threshold: 0.4 });
      io.observe(el);
    });
    return () => {
      off();
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  // Server-rendered with the final value, so no-JS and crawlers see real numbers
  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}

export default function Numbers() {
  return (
    <section className="numbers" aria-label="Experience in numbers" data-theme="light">
      <div className="wrap numbers-grid">
        {site.stats.map((s, i) => (
          <div className="num" key={s.label} data-reveal style={{ ["--d" as string]: `${i * 0.08}s` }}>
            <p className="num-label">{s.label}</p>
            <p className="num-value">
              <Counter value={s.value} />
              {s.suffix && <sup>{s.suffix}</sup>}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
