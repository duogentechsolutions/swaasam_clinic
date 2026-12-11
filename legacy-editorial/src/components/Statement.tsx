"use client";

import { useRef } from "react";
import { clamp, useFrame } from "@/lib/motion";

const TEXT =
  "For sixteen years, Dr. C. Siddhuraj has devoted a practice to the lungs, from the first consultation to the most delicate interventional procedure. More than three thousand bronchoscopies and seven hundred and fifty thoracoscopies later, the work continues, one breath at a time.";

/** Words light up in reading order as the paragraph scrolls through the screen. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const lastLit = useRef(-1);
  const words = TEXT.split(" ");

  useFrame(({ vh }) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top > vh || r.bottom < 0) return;
    const p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3));
    const lit = Math.floor(p * words.length);
    if (lit === lastLit.current) return;
    lastLit.current = lit;
    el.querySelectorAll<HTMLSpanElement>(".sw").forEach((w, i) => w.classList.toggle("on", i < lit));
  });

  return (
    <section className="statement" id="about" data-theme="light">
      <div className="wrap">
        <p className="label">( About )</p>
        <p className="scrub" ref={ref} aria-label={TEXT}>
          {words.map((w, i) => (
            <span key={i} aria-hidden="true">
              <span className="sw">{w}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
