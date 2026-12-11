"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { onReady, prefersReducedMotion, scrollToTarget, setLenis, startLoop, stopLoop } from "@/lib/motion";

/**
 * Page-wide behaviour: smooth scroll, the shared frame loop, in-page anchor
 * links, reveal-on-view and the light/dark theme cross-fade between sections.
 */
export default function Experience() {
  // Smooth scroll + frame loop
  useEffect(() => {
    const reduce = prefersReducedMotion();
    const lenis = reduce ? null : new Lenis({ duration: 1.15, easing: (t) => 1 - Math.pow(1 - t, 4) });
    setLenis(lenis);
    if (lenis && !document.documentElement.classList.contains("ready")) lenis.stop();
    let drawTimer = 0;
    let breatheTimer = 0;
    const off = onReady(() => {
      lenis?.start();
      // Draw the hero plate once the page has settled (triggered from JS so the transition always fires)
      const plate = document.querySelector(".plate");
      drawTimer = window.setTimeout(() => plate?.classList.add("drawn"), 700);
      // Breathing starts after the line drawing completes (animating the drawn group mid-transition stalls its repaint)
      breatheTimer = window.setTimeout(() => plate?.classList.add("breathing"), 3300);
    });
    startLoop();
    return () => {
      off();
      clearTimeout(drawTimer);
      clearTimeout(breatheTimer);
      stopLoop();
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  // Measure every line in the anatomical drawings so they can draw themselves on
  useEffect(() => {
    document.querySelectorAll<SVGGeometryElement>(".draw path:not(.dash), .draw circle").forEach((el) => {
      const len = Math.ceil(el.getTotalLength()) + 1;
      el.style.setProperty("--len", `${len}`);
      el.classList.add("ln");
    });
  }, []);

  // In-page anchors
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!;
      const target = id === "#top" ? 0 : document.querySelector<HTMLElement>(id);
      if (target === null) return;
      e.preventDefault();
      window.dispatchEvent(new Event("site:navigate"));
      scrollToTarget(target);
      if (target !== 0) history.replaceState(null, "", id);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Reveal on view: any [data-reveal] gets .in once visible
  useEffect(() => {
    let io: IntersectionObserver | null = null;
    const off = onReady(() => {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("in");
            io?.unobserve(e.target);
          }),
        { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
      );
      document.querySelectorAll("[data-reveal]").forEach((el) => io!.observe(el));
    });
    return () => {
      off();
      io?.disconnect();
    };
  }, []);

  // Theme cross-fade: the section under the middle of the screen sets the page colours
  useEffect(() => {
    const root = document.documentElement;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) root.dataset.theme = (e.target as HTMLElement).dataset.theme ?? "light";
        }),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("section[data-theme], footer[data-theme]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
