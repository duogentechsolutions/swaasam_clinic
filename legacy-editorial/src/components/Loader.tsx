"use client";

import { useEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/motion";
import { site } from "@/content/site";

/** Intro: counts 000 → 100, then lifts away. Shorter on repeat visits in a session. */
export default function Loader() {
  const [phase, setPhase] = useState<"run" | "done" | "gone">("run");
  const numRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const markReady = () => {
      root.classList.add("ready");
      window.dispatchEvent(new Event("site:ready"));
    };

    if (prefersReducedMotion()) {
      markReady();
      setPhase("gone");
      return;
    }

    const repeat = sessionStorage.getItem("swaasam:intro") === "1";
    sessionStorage.setItem("swaasam:intro", "1");
    const dur = repeat ? 600 : 1400;
    const start = performance.now();
    let raf = 0;
    const timers: number[] = [];

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      if (numRef.current) numRef.current.textContent = "100";
      if (barRef.current) barRef.current.style.transform = "scaleX(1)";
      const fonts = document.fonts?.ready ?? Promise.resolve();
      Promise.race([fonts, new Promise((r) => setTimeout(r, 400))]).then(() => {
        setPhase("done");
        timers.push(window.setTimeout(markReady, 200));
        timers.push(window.setTimeout(() => setPhase("gone"), 1400));
      });
    };

    const step = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      if (numRef.current) numRef.current.textContent = String(Math.round(e * 100)).padStart(3, "0");
      if (barRef.current) barRef.current.style.transform = `scaleX(${e})`;
      if (p < 1) raf = requestAnimationFrame(step);
      else finish();
    };
    // Timer fallback: animation frames pause in background tabs, the reveal must not.
    timers.push(window.setTimeout(finish, dur + 150));
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`loader ${phase === "done" ? "done" : ""}`} aria-hidden="true">
      <div className="loader-top">
        <span className="mask"><span>{site.clinic}</span></span>
        <span className="mask"><span>{site.tagline}</span></span>
      </div>
      <div className="loader-count"><span ref={numRef}>000</span></div>
      <div className="loader-line"><span ref={barRef} /></div>
    </div>
  );
}
