"use client";

import { useRef } from "react";
import { clamp, useFrame } from "@/lib/motion";
import { site } from "@/content/site";
import Words from "./Words";

/** The line draws across as you scroll; each step lights up as the line reaches it. */
export default function Journey() {
  const ref = useRef<HTMLDivElement>(null);

  useFrame(({ vh }) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top > vh || r.bottom < 0) return;
    const p = clamp((vh * 0.8 - r.top) / (vh * 0.5));
    el.style.setProperty("--sp", p.toFixed(4));
    const n = site.journey.length - 1;
    el.querySelectorAll("li").forEach((li, i) => li.toggleAttribute("data-lit", p >= i / n - 0.001));
  });

  return (
    <section className="journey" data-theme="light">
      <div className="wrap">
        <p className="label">( How care works )</p>
        <Words as="h2" className="h2" text="From the first visit to *full* recovery." />
        <div className="steps-wrap" ref={ref}>
          <span className="steps-line" aria-hidden="true" />
          <ol className="steps">
            {site.journey.map((s, i) => (
              <li key={s.title}>
                <span className="dot" aria-hidden="true" />
                <span className="s-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
