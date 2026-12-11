"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, getLenis, prefersReducedMotion, useFrame } from "@/lib/motion";
import { site } from "@/content/site";
import { Figure } from "./Figures";
import Words from "./Words";

const ROMAN = ["I", "II", "III", "IV", "V"];

/** Vertical scroll drives a horizontal track while the section stays pinned (desktop). */
export default function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const distance = useRef(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const layout = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;
      const pinned = window.innerWidth > 760 && !prefersReducedMotion();
      distance.current = pinned ? track.scrollWidth - window.innerWidth : 0;
      section.style.height = pinned ? `${distance.current + window.innerHeight}px` : "";
      if (!pinned) track.style.transform = "";
      getLenis()?.resize();
    };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(document.body);
    document.fonts?.ready.then(layout);
    return () => ro.disconnect();
  }, []);

  useFrame(({ vh, vw }) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const r = section.getBoundingClientRect();
    if (r.bottom < -vh || r.top > vh * 2) return;

    if (distance.current > 0) {
      const p = clamp(-r.top / (r.height - vh));
      track.style.transform = `translate3d(${(-p * distance.current).toFixed(1)}px,0,0)`;
      barRef.current?.style.setProperty("--hp", p.toFixed(4));
    }

    // Panel focus + line drawings
    let focus = 0;
    track.querySelectorAll<HTMLElement>(".h-panel[data-i]").forEach((panel) => {
      const pr = panel.getBoundingClientRect();
      const visible = pr.left < vw * 0.85 && pr.top < vh * 0.85 && pr.bottom > 0;
      if (visible) panel.classList.add("drawn");
      const centre = pr.left + pr.width / 2;
      if (distance.current > 0 ? centre < vw * 0.75 : pr.top < vh * 0.6) focus = Number(panel.dataset.i);
    });
    setIndex((prev) => (prev === focus ? prev : focus));
  });

  return (
    <section className="expertise" id="expertise" ref={sectionRef} data-theme="dark">
      <div className="h-pin">
        <div className="h-counter" aria-hidden="true">
          <span className="h-counter-roll" style={{ ["--n" as string]: index }}>
            {ROMAN.map((r) => <span key={r}>{r}</span>)}
          </span>
          <span className="h-counter-total">/ V</span>
        </div>
        <div className="h-track" ref={trackRef}>
          <div className="h-panel h-intro">
            <p className="label">( Expertise )</p>
            <Words as="h2" className="h2-xl" text="Five disciplines. *One* pair of lungs." />
            <p className="h-hint" aria-hidden="true">Keep scrolling <i>→</i></p>
          </div>

          {site.expertise.map((e, i) => (
            <article className="h-panel" key={e.key} data-i={i} data-focus={index === i ? "" : undefined}>
              <header>
                <span className="roman">{ROMAN[i]}.</span>
                <span className="tag">{e.tag}</span>
              </header>
              <Figure name={e.key} />
              <h3>{e.title}</h3>
              <p>{e.desc}</p>
            </article>
          ))}
        </div>
        <div className="h-progress" aria-hidden="true"><span ref={barRef} /></div>
      </div>
    </section>
  );
}
